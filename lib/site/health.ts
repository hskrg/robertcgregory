/**
 * PLAT-649: RCG health, the same shape as Pavilion and Business Rocket /api/health (ok, service,
 * per-desk probes, 503 on any error) so UptimeRobot and the fleet can watch robertcgregory.com.
 * Public output never includes a secret, a row or an error message; only ok / skipped / error.
 * The Staff Health desk shows the longer checklist (settings present or missing, never values).
 */
import type { Query } from '@/lib/staff/data/query'
import { robMediaR2Config } from '@/lib/staff/data/media-store'
import { rcgMailboxSet } from '@/lib/staff/rcg-brand'
import { referralEmailStatus } from '@/lib/staff/referral-email-status'
import { getSeoRow, seoReadiness, type SeoRow } from '@/lib/staff/seo/store'
import { seoBrAvailable } from '@/lib/staff/seo/br-google'
import { mutesReadiness } from '@/lib/staff/notification-mutes'
import { brandWriterStatus } from '@/lib/staff/brand-writer'
import { newsletterMailSettings } from '@/lib/staff/newsletter/mail'
import { newsletterReadiness } from '@/lib/staff/newsletter/store'
import { goalsReadiness } from '@/lib/staff/marketing/scorecard'
import { competitorsReadiness } from '@/lib/staff/social-extras/competitors'
import { isSocialProductionEnabled } from '@hskrg/social'

type Env = Record<string, string | undefined>
export type Probe = 'ok' | 'skipped' | 'error'

const withTimeout = <T,>(p: Promise<T>, ms: number) =>
  Promise.race([p, new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timed out')), ms))])

async function probe(q: Query | null, sql: string, ms: number): Promise<Probe> {
  if (!q) return 'skipped'
  try {
    await withTimeout(q(sql, []), ms)
    return 'ok'
  } catch {
    return 'error'
  }
}

/** The tables the public site and the desks read, through the rcg_staff role. */
export const HEALTH_PROBES = {
  socialDesk: 'select id from rcg.social_posts limit 1',
  blog: 'select id from staff_referral_blog_posts limit 1',
  roles: 'select id from staff_referral_roles limit 1',
} as const

export type RcgHealth = {
  ok: boolean
  service: 'rcg'
  database: 'configured' | 'not-configured'
  socialDesk: Probe
  blog: Probe
  roles: Probe
  ms: number
  at: string
}

export async function rcgHealth(q: Query | null, now = () => Date.now(), timeoutMs = 2000): Promise<RcgHealth> {
  const started = now()
  const [socialDesk, blog, roles] = await Promise.all([
    probe(q, HEALTH_PROBES.socialDesk, timeoutMs),
    probe(q, HEALTH_PROBES.blog, timeoutMs),
    probe(q, HEALTH_PROBES.roles, timeoutMs),
  ])
  return {
    ok: [socialDesk, blog, roles].every((p) => p !== 'error'),
    service: 'rcg',
    database: q ? 'configured' : 'not-configured',
    socialDesk,
    blog,
    roles,
    ms: now() - started,
    at: new Date(now()).toISOString(),
  }
}

/** `optional` rows switch a desk on; missing, they are not a fault, so they raise no alert (PLAT-871 line 6). */
export type HealthCheck = { id: string; label: string; ok: boolean; detail: string; optional?: boolean }

const set = (env: Env, k: string) => Boolean(env[k]?.trim())

/** The Staff Health desk list: settings this deploy needs, present or missing. Never a value. */
export function rcgSettingsChecks(env: Env, now: Date = new Date()): HealthCheck[] {
  const check = (id: string, label: string, ok: boolean, good: string, bad: string, optional = false): HealthCheck => ({ id, label, ok, detail: ok ? good : bad, ...(optional ? { optional } : {}) })
  // PLAT-871 line 6: the Outbound sending gate, the settings the sending job checks that this deploy mirrors.
  const gate = referralEmailStatus(env, now, 0, null)
  return [
    check('database', 'RCG database', set(env, 'RCG_DATABASE_URL'), 'RCG_DATABASE_URL is set (rcg_staff role).', 'RCG_DATABASE_URL is missing: every desk says Connecting soon.'),
    check('owners', 'Staff owners', set(env, 'RCG_STAFF_OWNERS'), 'RCG_STAFF_OWNERS is set.', 'RCG_STAFF_OWNERS is empty: nobody can open RCG Staff.'),
    check('session', 'Staff sessions', set(env, 'ACCOUNT_SESSION_SECRET'), 'ACCOUNT_SESSION_SECRET is set.', 'ACCOUNT_SESSION_SECRET is missing: sign-in cannot work.'),
    check(
      'handoff',
      'HSKRG Staff handoff',
      set(env, 'RCG_WARP_SECRET') || set(env, 'STAFF_WARP_SECRET'),
      'The handoff secret is set (RCG_WARP_SECRET, or STAFF_WARP_SECRET as the fallback).',
      'No handoff secret: Continue with HSKRG Staff cannot sign in.',
    ),
    check('media', 'Media storage (R2)', robMediaR2Config(env) != null, 'R2 media storage is set for uploads.', 'R2 media storage is not set: uploads fail.'),
    check('cron', 'Cron secret', set(env, 'CRON_SECRET'), 'CRON_SECRET is set (/api/cron/sync-roles).', 'CRON_SECRET is missing: /api/cron/sync-roles refuses every run.'),
    check(
      'sends',
      'Referral email sends',
      env.ROB_REFERRALS_SENDS_AUTHORIZED === 'yes',
      'Sends are authorized (ROB_REFERRALS_SENDS_AUTHORIZED=yes).',
      'Sends are not authorized (ROB_REFERRALS_SENDS_AUTHORIZED). Referral email stays paused.',
    ),
    check(
      'outbound-gate',
      'Outbound sending gate',
      gate.missing.length === 0,
      `Every setting I can see from here is in place${gate.warmupDay != null ? ` (warmup day ${gate.warmupDay}, up to ${gate.dailyCap} a day)` : ''}. The mailbox password and the unsubscribe key are checked by the sending job on hskrg.com.`,
      `Outbound sequences cannot send. ${gate.missing.join(' ')}`,
    ),
    // PLAT-871: Messages switches on when both are set. Names only, never the values.
    check(
      'mailbox',
      'Messages mailbox',
      rcgMailboxSet(env),
      'RCG_MAILBOX_EMAIL and RCG_MAILBOX_APP_PASSWORD are set: Messages is on.',
      `Messages is off. Missing: ${[!String(env.RCG_MAILBOX_EMAIL || '').includes('@') ? 'RCG_MAILBOX_EMAIL' : '', !String(env.RCG_MAILBOX_APP_PASSWORD || '').replace(/\s/g, '') ? 'RCG_MAILBOX_APP_PASSWORD (a Google app password)' : ''].filter(Boolean).join(' and ')}.`,
      true,
    ),
    // PLAT-871 line 5: Analytics reads RCG's numbers from HSKRG with this key. Name only.
    check('analytics', 'Analytics key', (env.HSKRG_RCG_KEY?.trim() || '').length >= 16, 'HSKRG_RCG_KEY is set: Analytics can read my numbers from HSKRG.', 'HSKRG_RCG_KEY is not set (16 or more characters, the same value as on the hskrg.com project): Analytics says it is not set up.', true),
    // PLAT-871 line 10b. Optional: without it the Brand kit is built by hand.
    check('brand-writer', 'Brand kit writer', brandWriterStatus(env).ready, 'OPENAI_API_KEY is set and the shared package knows RCG: Generate writes my kit in the first person.', `The writer is off; I build the kit by hand. ${brandWriterStatus(env).missing.join(' ')}`, true),
    // PLAT-960: the global social kill switch (fail closed). Off pauses publishing, Buffer handoff and generation everywhere.
    check('social-production', 'Social production', isSocialProductionEnabled(env), 'SOCIAL_PRODUCTION_ENABLED=true: social publishing, Buffer handoff and generation run.', 'Social production paused: SOCIAL_PRODUCTION_ENABLED is not true. Nothing publishes, hands off to Buffer or generates; scheduled posts stay scheduled. Set it to true (here and on hskrg.com) to resume.', true),
    check('indexnow', 'IndexNow key', /^[a-f0-9]{32}$/i.test(env.INDEXNOW_KEY?.trim() || ''), 'INDEXNOW_KEY is set: new posts ping Bing and others.', 'INDEXNOW_KEY is not set: new posts wait for a normal crawl.', true),
    // PLAT-871 line 8: what nurture mail needs before a sequence can start. Names only.
    (() => {
      const lacking = newsletterMailSettings(env).filter((x) => !x.ok).map((x) => x.name)
      return check('nurture-mail', 'Nurture sequences mail', lacking.length === 0, 'Every nurture mail setting is set (Resend key, sender, link secret, postal address, webhook secret, cron secret).', `Nurture sequences cannot send. Missing: ${lacking.join(', ')}.`, true)
    })(),
  ]
}

export type SeoSourceState = Pick<SeoRow, 'via' | 'siteUrl' | 'email'>

/**
 * PLAT-871: where the SEO desk's Google numbers come from, as it is saved now. Two sources can
 * serve it: my own Google sign-in, or Business Rocket's connection (BR_RCG_SEO_KEY). One connected
 * source is enough, so the row is OK then, and the other source is named as a backup, never as
 * something missing. `row` null means the saved state could not be read (the SEO table row above
 * says why), so this row is not checked. Like the key row it replaces, it never raises an alert of
 * its own: the SEO desk shows the same state on its Google card. Names only, never a value.
 */
export function seoGoogleCheck(row: SeoSourceState | null, env: Env): HealthCheck {
  const id = 'seo-google'
  const label = 'SEO Google source (Search Console and Traffic)'
  const brKey = seoBrAvailable(env)
  if (!row) return { id, label, ok: false, detail: 'Not checked: I could not read the SEO desk state. The SEO desk table row says why.', optional: true }
  const who = row.email ? ` as ${row.email}` : ''
  if (row.via === 'google' && row.siteUrl) {
    return { id, label, ok: true, detail: `Search Console is connected through my own Google sign-in${who} (${row.siteUrl}). ${brKey ? 'Business Rocket is also set up as a backup source.' : 'Business Rocket (BR_RCG_SEO_KEY) is an optional backup source. It is not set, and I do not need it.'}` }
  }
  if (row.via === 'business-rocket' && row.siteUrl && brKey) {
    return { id, label, ok: true, detail: `Search Console is connected through Business Rocket${who} (${row.siteUrl}).` }
  }
  if (row.via === 'business-rocket' && !brKey) {
    return { id, label, ok: false, detail: 'I chose Business Rocket as the source, but BR_RCG_SEO_KEY is not set on this deploy (16 or more characters, the same value as on the Business Rocket project). One step: set it, or open SEO and press Use my Google sign-in.', optional: true }
  }
  if (row.via) {
    return { id, label, ok: false, detail: `Google is connected${who}, but no robertcgregory.com property is picked, so the SEO desk has no Search Console numbers. One step: open SEO, and on the Google card press Check again (the account must be a user on the robertcgregory.com Search Console property).`, optional: true }
  }
  return { id, label, ok: false, detail: `Neither source is connected, so the SEO desk has no Search Console or Traffic numbers. One step: open SEO and press Connect Google${brKey ? ', or choose Through Business Rocket' : ''}.`, optional: true }
}

/**
 * PLAT-871 line 6: desk tables that arrive by migration. Staff Health only, never /api/health: a
 * table that is not there yet is a setup step, not an outage, so monitors must not go red for it.
 */
export async function rcgTableChecks(q: Query | null, env: Env = process.env): Promise<HealthCheck[]> {
  const [seo, mutes, nurture, goals, competitors] = await Promise.all([seoReadiness(q), mutesReadiness(q), newsletterReadiness(q), goalsReadiness(q), competitorsReadiness(q)])
  const seoRow = seo.ready && q ? await getSeoRow(q).catch(() => null) : null
  return [
    { id: 'seo-table', label: 'SEO desk table (rcg.seo_workspace)', ok: seo.ready, detail: seo.ready ? 'The table is there and I can read and write it.' : seo.missing.join(' ') },
    seoGoogleCheck(seoRow, env),
    // Optional: without it alerts still list; only Mute is off.
    { id: 'mutes-table', label: 'Alert mutes table (rcg.notification_mutes)', ok: mutes.ready, detail: mutes.ready ? 'The table is there: I can mute a known alert.' : `Mute is off. ${mutes.missing.join(' ')}`, optional: true },
    // PLAT-871 line 8. Optional: a setup step for a desk that sends nothing until it is done.
    { id: 'nurture-tables', label: 'Nurture sequences tables (rcg.newsletter_*)', ok: nurture.ready, detail: nurture.ready ? 'The five tables are there and I can read and write them.' : `Nurture sequences is off. ${nurture.missing.join(' ')}`, optional: true },
    // PLAT-871 line 9. Optional: without it the scorecard shows the default goals; only saving my own targets is off.
    { id: 'goals-table', label: 'Marketing goals table (rcg.marketing_goals)', ok: goals.ready, detail: goals.ready ? 'The table is there: I can save my own targets.' : `The scorecard shows the default goals. ${goals.missing.join(' ')}`, optional: true },
    // PLAT-871 line 10. Optional: without it Social > Competitors says what is missing; nothing else depends on it.
    { id: 'competitors-table', label: 'Competitors watchlist table (rcg.social_competitors)', ok: competitors.ready, detail: competitors.ready ? 'The table is there: I can keep my watchlist.' : `Social > Competitors is off. ${competitors.missing.join(' ')}`, optional: true },
  ]
}
