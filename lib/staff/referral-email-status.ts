/**
 * Referral email sending status for RCG Staff (PLAT-577 R4). The PLAT-523 tick runs on the
 * platform cron with the mailbox and unsubscribe keys, which RCG never holds. RCG Staff shows the
 * same warmup day, daily cap and send count from the non-secret settings below (same values as on
 * hskrg.com) plus the outbound log, and says where the secret checks live.
 *
 * Env (non-secret, same values as the hskrg.com project): ROB_REFERRALS_SENDS_AUTHORIZED,
 * ROB_REFERRALS_WARMUP_START, ROB_REFERRALS_DAILY_CAP, ROB_REFERRALS_POSTAL_ADDRESS,
 * ROB_REFERRALS_SENDER_NAME.
 */
import { ROB_REFERRALS_MAILBOX, ROB_REFERRALS_OWNER, robReferralsWarmupDay } from '@hskrg/rcg'
import { ROB_OUTBOUND_DEFAULT_DAILY_CAP, robOutboundDailyCap } from '@hskrg/rcg/server'

/**
 * One line of the sending gate (PLAT-871 line 4), from the list in the platform's
 * docs/ROB-REFERRALS-OUTBOUND.md. 'ok' and 'missing' are settings this deploy mirrors;
 * 'platform' is a secret only the sending job on hskrg.com holds, so RCG Staff cannot see it.
 * Names only, never a value (the warmup date and the cap are not secrets).
 */
export type ReferralEmailGateRow = { id: string; label: string; setting: string; state: 'ok' | 'missing' | 'platform' | 'optional'; detail: string }

type Env = Record<string, string | undefined>

export type ReferralEmailStatus = {
  mailbox: string
  authorized: boolean
  warmupDay: number | null
  dailyCap: number
  sendsToday: number
  lastSentAt: string | null
  /** Settings RCG Staff can see that would stop sends, in the order to fix them. */
  missing: string[]
  /** The mailbox password and unsubscribe key are checked on the platform only. */
  platformChecks: string
  /** PLAT-871: every setting the sending job checks, in the order to fix them. */
  gate: ReferralEmailGateRow[]
  /** When and how fast it sends, in plain words. */
  rules: string[]
  /** PLAT-871: when approved steps next start going out (the weekday window), in plain words. */
  nextWindow: { open: boolean; label: string }
}

export function referralEmailStatus(env: Env, now: Date, sends: number, lastSentAt: string | null): ReferralEmailStatus {
  const missing: string[] = []
  const authorized = env.ROB_REFERRALS_SENDS_AUTHORIZED === 'yes'
  if (!authorized) missing.push('Sends are not authorized yet (ROB_REFERRALS_SENDS_AUTHORIZED).')
  const rawStart = String(env.ROB_REFERRALS_WARMUP_START || '').trim()
  const warmupDay = robReferralsWarmupDay(now, env)
  if (!rawStart) missing.push('Warmup has not started (ROB_REFERRALS_WARMUP_START).')
  else if (warmupDay == null) missing.push('ROB_REFERRALS_WARMUP_START must be a date like 2026-12-01.')
  else if (warmupDay < 0) missing.push(`Warmup starts ${rawStart}. No sends before then.`)
  if (!String(env.ROB_REFERRALS_POSTAL_ADDRESS || '').trim()) missing.push('The postal address is not set (ROB_REFERRALS_POSTAL_ADDRESS).')
  const capRaw = Number(env.ROB_REFERRALS_DAILY_CAP)
  const maxCap = Number.isFinite(capRaw) && capRaw > 0 ? capRaw : ROB_OUTBOUND_DEFAULT_DAILY_CAP
  const cap = missing.length ? 0 : robOutboundDailyCap(warmupDay, maxCap)
  const proven = lastSentAt ? ` An email went out ${lastSentAt.slice(0, 10)}, so it was set then.` : ''
  const gate: ReferralEmailGateRow[] = [
    { id: 'mailbox', label: 'Mailbox sign-in', setting: 'ROB_REFERRALS_SMTP_USER, ROB_REFERRALS_SMTP_APP_PASSWORD', state: 'platform', detail: `Held by the sending job on hskrg.com only. I cannot see it from here.${proven}` },
    { id: 'postal', label: 'Postal address', setting: 'ROB_REFERRALS_POSTAL_ADDRESS', state: String(env.ROB_REFERRALS_POSTAL_ADDRESS || '').trim() ? 'ok' : 'missing', detail: String(env.ROB_REFERRALS_POSTAL_ADDRESS || '').trim() ? 'Set. It goes in the footer of every email.' : 'Not set. Every email needs my postal address in the footer.' },
    { id: 'unsubscribe', label: 'Unsubscribe key', setting: 'ROB_REFERRALS_UNSUBSCRIBE_SECRET', state: 'platform', detail: `Held by the sending job on hskrg.com only. It signs the unsubscribe link.${proven}` },
    {
      id: 'warmup',
      label: 'Warmup start',
      setting: 'ROB_REFERRALS_WARMUP_START',
      state: rawStart && warmupDay != null && warmupDay >= 0 ? 'ok' : 'missing',
      detail: !rawStart ? 'Not set. Warmup has not started.' : warmupDay == null ? 'It must be a date like 2026-12-01.' : warmupDay < 0 ? `Starts ${rawStart}. No sends before then.` : `Started ${rawStart}. Today is warmup day ${warmupDay}.`,
    },
    { id: 'authorized', label: 'Sends authorized', setting: 'ROB_REFERRALS_SENDS_AUTHORIZED', state: authorized ? 'ok' : 'missing', detail: authorized ? 'Set to yes.' : 'Not set to yes. This is the last switch: nothing sends without it.' },
    { id: 'cap', label: 'Daily cap', setting: 'ROB_REFERRALS_DAILY_CAP', state: 'optional', detail: `${Number.isFinite(capRaw) && capRaw > 0 ? `Set to ${Math.min(50, Math.floor(capRaw))}` : `Not set, so ${ROB_OUTBOUND_DEFAULT_DAILY_CAP}`} a day once warmup and the ramp are done. Never above 50.` },
  ]
  const rules = [
    'Monday to Friday, 9 AM to 5 PM Eastern. One email at a time, at least 4 minutes apart.',
    `At most 5 a day for the first 14 days, then 5 plus 3 more each day, up to ${Math.min(50, Math.floor(maxCap))} a day.`,
    'Only an approved step sends, and only to a verified pool address that is not suppressed.',
    'Every email carries the referral disclosure, my postal address and a one-click unsubscribe link. Plain text, no open or click tracking.',
    'A reply, a hard bounce or an unsubscribe suppresses that address and cancels its unsent steps.',
  ]
  return {
    gate,
    rules,
    nextWindow: nextSendWindow(now),
    mailbox: ROB_REFERRALS_MAILBOX,
    authorized,
    warmupDay,
    dailyCap: cap,
    sendsToday: sends,
    lastSentAt,
    missing,
    platformChecks: 'The mailbox password and the unsubscribe key are checked by the sending job on hskrg.com, not here.',
  }
}

const ET_PARTS = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', hourCycle: 'h23' })
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const DAY_NAME = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

/**
 * When the sending job next works through approved steps: Monday to Friday, 9 AM to 5 PM Eastern
 * (the first rule above). `open` is true inside the window. Plain words for the desk.
 */
export function nextSendWindow(now: Date): { open: boolean; label: string } {
  const parts = ET_PARTS.formatToParts(now)
  const day = DAYS.indexOf(parts.find((x) => x.type === 'weekday')?.value || 'Mon')
  const hour = Number(parts.find((x) => x.type === 'hour')?.value || 0)
  const weekday = day >= 1 && day <= 5
  if (weekday && hour >= 9 && hour < 17) return { open: true, label: 'now (the window is open until 5 PM Eastern today)' }
  if (weekday && hour < 9) return { open: false, label: 'today at 9 AM Eastern' }
  // After hours or a weekend: the next weekday morning.
  const next = day === 5 ? 1 : day === 6 ? 1 : day + 1
  return { open: false, label: `${day !== 5 && day !== 6 ? 'tomorrow' : DAY_NAME[next]} at 9 AM Eastern` }
}

export function senderSettings(env: Env) {
  return {
    postalAddress: String(env.ROB_REFERRALS_POSTAL_ADDRESS || '').trim(),
    senderName: String(env.ROB_REFERRALS_SENDER_NAME || '').trim() || ROB_REFERRALS_OWNER.name,
  }
}
