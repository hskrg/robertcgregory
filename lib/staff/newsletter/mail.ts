/**
 * What RCG nurture mail needs before anything can send (PLAT-871 line 8). Names only, never values.
 * RCG sends nurture mail through its own Resend domain (not my mailbox, which Messages and the
 * referral outbound use), so a bounce or complaint on a list never touches my own address.
 */
type Env = Record<string, string | undefined>

/** The send engine is in this deploy (lib/staff/newsletter/send.ts). Tests pass false to prove the off state. */
export const NEWSLETTER_SEND_BUILT = true

export type MailSetting = { name: string; ok: boolean; what: string }

const set = (env: Env, name: string) => String(env[name] || '').trim()

/** `Name <address@domain>` or a bare address. */
export function newsletterFrom(env: Env): { email: string; name: string } | null {
  const raw = set(env, 'RCG_NEWSLETTER_FROM')
  const m = raw.match(/^\s*(?:"?([^"<]*?)"?\s*)?<([^<>\s]+@[^<>\s]+\.[^<>\s]+)>\s*$/)
  if (m) return { email: m[2]!, name: (m[1] || '').trim() || 'Rob Gregory' }
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(raw) ? { email: raw, name: 'Rob Gregory' } : null
}

/** The footer's postal address: the nurture one, or the referral outbound's when that is set on this deploy. */
export function newsletterPostalAddress(env: Env): string {
  return set(env, 'RCG_NEWSLETTER_POSTAL_ADDRESS') || set(env, 'ROB_REFERRALS_POSTAL_ADDRESS')
}

export function newsletterMailSettings(env: Env): MailSetting[] {
  return [
    { name: 'RESEND_API_KEY', ok: set(env, 'RESEND_API_KEY').length >= 8, what: 'the Resend API key for the robertcgregory.com sending domain' },
    { name: 'RCG_NEWSLETTER_FROM', ok: newsletterFrom(env) != null, what: 'the sender, for example Rob Gregory <rob@mail.robertcgregory.com>, on a domain verified in Resend' },
    { name: 'NEWSLETTER_TRACK_SECRET', ok: set(env, 'NEWSLETTER_TRACK_SECRET').length >= 16, what: 'a random string of 16 or more characters that signs the unsubscribe, open and click links' },
    { name: 'RCG_NEWSLETTER_POSTAL_ADDRESS', ok: newsletterPostalAddress(env).length >= 10, what: 'the postal address shown in the footer of every email (the law requires one); ROB_REFERRALS_POSTAL_ADDRESS is used when it is set here' },
    { name: 'RESEND_WEBHOOK_SECRET', ok: set(env, 'RESEND_WEBHOOK_SECRET').length >= 8, what: 'the signing secret of the Resend webhook, so a bounce or complaint stops mail to that address' },
    { name: 'CRON_SECRET', ok: set(env, 'CRON_SECRET').length >= 8, what: 'the secret the daily drip job runs with' },
  ]
}

/** Can a nurture email go out? `missing` says what to set, one line each. */
export function newsletterMailReadiness(env: Env, built = NEWSLETTER_SEND_BUILT): { ready: boolean; missing: string[] } {
  const missing = newsletterMailSettings(env)
    .filter((s) => !s.ok)
    .map((s) => `${s.name} is not set: ${s.what}.`)
  if (!built) missing.unshift('Sending is switched off in this build.')
  return { ready: missing.length === 0, missing }
}
