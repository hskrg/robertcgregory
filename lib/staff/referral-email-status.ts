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
  return {
    mailbox: ROB_REFERRALS_MAILBOX,
    authorized,
    warmupDay,
    dailyCap: missing.length ? 0 : robOutboundDailyCap(warmupDay, maxCap),
    sendsToday: sends,
    lastSentAt,
    missing,
    platformChecks: 'The mailbox password and the unsubscribe key are checked by the sending job on hskrg.com, not here.',
  }
}

export function senderSettings(env: Env) {
  return {
    postalAddress: String(env.ROB_REFERRALS_POSTAL_ADDRESS || '').trim(),
    senderName: String(env.ROB_REFERRALS_SENDER_NAME || '').trim() || ROB_REFERRALS_OWNER.name,
  }
}
