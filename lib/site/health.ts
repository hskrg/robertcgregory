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
import { seoReadiness } from '@/lib/staff/seo/store'
import { mutesReadiness } from '@/lib/staff/notification-mutes'
import { newsletterMailSettings } from '@/lib/staff/newsletter/mail'
import { newsletterReadiness } from '@/lib/staff/newsletter/store'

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
    // PLAT-871: the SEO desk reads Search Console and Analytics through Business Rocket with this key. Name only.
    check('seo-google', 'SEO Google key (through Business Rocket)', (env.BR_RCG_SEO_KEY?.trim() || '').length >= 16, 'BR_RCG_SEO_KEY is set: the SEO desk reads Search Console and Analytics through Business Rocket.', 'BR_RCG_SEO_KEY is not set (16 or more characters, the same value as on the Business Rocket project): the SEO desk has no Search Console or Traffic numbers.', true),
    check('indexnow', 'IndexNow key', /^[a-f0-9]{32}$/i.test(env.INDEXNOW_KEY?.trim() || ''), 'INDEXNOW_KEY is set: new posts ping Bing and others.', 'INDEXNOW_KEY is not set: new posts wait for a normal crawl.', true),
    // PLAT-871 line 8: what nurture mail needs before a sequence can start. Names only.
    (() => {
      const lacking = newsletterMailSettings(env).filter((x) => !x.ok).map((x) => x.name)
      return check('nurture-mail', 'Nurture sequences mail', lacking.length === 0, 'Every nurture mail setting is set (Resend key, sender, link secret, postal address, webhook secret, cron secret).', `Nurture sequences cannot send. Missing: ${lacking.join(', ')}.`, true)
    })(),
  ]
}

/**
 * PLAT-871 line 6: desk tables that arrive by migration. Staff Health only, never /api/health: a
 * table that is not there yet is a setup step, not an outage, so monitors must not go red for it.
 */
export async function rcgTableChecks(q: Query | null): Promise<HealthCheck[]> {
  const [seo, mutes, nurture] = await Promise.all([seoReadiness(q), mutesReadiness(q), newsletterReadiness(q)])
  return [
    { id: 'seo-table', label: 'SEO desk table (rcg.seo_workspace)', ok: seo.ready, detail: seo.ready ? 'The table is there and I can read and write it.' : seo.missing.join(' ') },
    // Optional: without it alerts still list; only Mute is off.
    { id: 'mutes-table', label: 'Alert mutes table (rcg.notification_mutes)', ok: mutes.ready, detail: mutes.ready ? 'The table is there: I can mute a known alert.' : `Mute is off. ${mutes.missing.join(' ')}`, optional: true },
    // PLAT-871 line 8. Optional: a setup step for a desk that sends nothing until it is done.
    { id: 'nurture-tables', label: 'Nurture sequences tables (rcg.newsletter_*)', ok: nurture.ready, detail: nurture.ready ? 'The five tables are there and I can read and write them.' : `Nurture sequences is off. ${nurture.missing.join(' ')}`, optional: true },
  ]
}
