/**
 * PLAT-819: RCG Staff alerts land on the one "Notifications: RCG" board card, through the shared
 * board-notify sink (createBoardAlertSink, from @hskrg/social/server). No board client lives in
 * this app. The card's brand slug is rob-referrals (the workspace id), the same card the platform
 * already files RCG-row alerts on; the label Staff and the board see is RCG.
 *
 * HSKRG_AGENT_API_KEY is production-only on the robertcgregory Vercel project. With no key
 * (preview, dev, tests) the sink files nothing, this module logs and returns, and nothing throws.
 *
 * Call initBoardNotifySink() at the top of a cron handler (idempotent). The daily nurture-health
 * cron also runs syncRcgBoardAlerts (open Staff notifications through the same sink, plus the
 * weekly alert-path self-test and the open-alerts-but-no-card check).
 */
import { setBoardAlertSink as setSocialSink } from '@hskrg/social'
import { setBoardAlertSink as setNewsletterSink } from '@hskrg/newsletter'
import { createBoardAlertSink, runAlertPathChecks } from '@hskrg/social/server'
import { SITE_ORIGIN } from '@/lib/site/pages'
import { rcgAlertState } from '@/lib/staff/notifications-api'
import type { Query } from '@/lib/staff/data/query'

/** The board card marker; must stay the workspace id so RCG and the platform share one card. */
export const RCG_BOARD_BRAND = 'rob-referrals'
/** The label on the card and in Staff (PLAT-561). */
export const RCG_BOARD_LABEL = 'RCG'

let initialized = false
const lastAlertPathCheck = new Map<string, number>()

type Sink = Parameters<typeof setSocialSink>[0]
type Env = Record<string, string | undefined>

function inTest(): boolean {
  return Boolean(process.env.NODE_TEST_CONTEXT) || process.env.NODE_ENV === 'test'
}

function hasBoardKey(env: Env = process.env): boolean {
  return Boolean(String(env.HSKRG_AGENT_API_KEY || '').trim())
}

/** Preview/dev/tests use workspace id `rcg` today; they belong on the same RCG card. */
export function rcgBoardAlert(alert: { brand: string; brandLabel?: string; [k: string]: unknown }): { brand: string; brandLabel: string } & Record<string, unknown> {
  const brand = String(alert.brand || '').trim().toLowerCase()
  if (brand === RCG_BOARD_BRAND || brand === 'rcg') {
    return { ...alert, brand: RCG_BOARD_BRAND, brandLabel: RCG_BOARD_LABEL }
  }
  return { ...alert, brand: alert.brand, brandLabel: alert.brandLabel || alert.brand }
}

function defaultSink(): Sink {
  const inner = createBoardAlertSink({ staffOrigin: SITE_ORIGIN })
  return ((alert, now) => inner(rcgBoardAlert(alert) as Parameters<typeof inner>[0], now)) as Sink
}

/**
 * Install the shared sink for social and newsletter fileBoardAlert. No-op after the first call.
 * In a test, a call without `make` does nothing (the real board is never reached). `make` is for tests.
 */
export function initBoardNotifySink(make?: () => Sink): void {
  if (initialized) return
  if (!make && inTest()) return
  initialized = true
  try {
    const inner = (make || defaultSink)()
    const sink: Sink = (alert, now) => inner(rcgBoardAlert(alert as { brand: string; brandLabel?: string }) as Parameters<Sink>[0], now)
    setSocialSink(sink)
    setNewsletterSink(sink as Parameters<typeof setNewsletterSink>[0])
  } catch (err) {
    initialized = false
    console.error('[board-notify] init failed', err instanceof Error ? err.message : 'failed')
  }
}

export async function runAlertPathCheckOnce(
  brand: string,
  brandLabel: string,
  countOpen?: () => Promise<number>,
  run: typeof runAlertPathChecks = runAlertPathChecks,
  now: Date = new Date(),
): Promise<{ brand: string; ok: boolean; selfTest: string; card: string | null } | null> {
  const prev = lastAlertPathCheck.get(brand)
  if (prev !== undefined && now.getTime() - prev < 3_600_000) return null
  lastAlertPathCheck.set(brand, now.getTime())
  try {
    const openCount = countOpen ? await countOpen().catch(() => undefined) : undefined
    const r = await run({ brand, brandLabel, openCount, now })
    if (!r.ok) console.error('[alert-path]', brand, 'FAILED', r.selfTest.status === 'failed' ? r.selfTest.detail : '', r.card && !r.card.ok ? r.card.detail : '')
    return { brand, ok: r.ok, selfTest: r.selfTest.status, card: r.card ? r.card.status : null }
  } catch (err) {
    console.error('[alert-path]', brand, 'check crashed', err instanceof Error ? err.message : 'failed')
    return { brand, ok: false, selfTest: 'failed', card: null }
  }
}

export type BoardSyncResult =
  | { ok: true; skipped: 'no-key' | 'test'; filed: number; alertPath: null }
  | { ok: boolean; skipped?: undefined; filed: number; alertPath: { brand: string; ok: boolean; selfTest: string; card: string | null } | null }

/**
 * Push each open Staff notification through the shared sink (does not check off other lines on the
 * card: the platform also files RCG-row alerts here). Then the weekly self-test and the
 * open-alerts-but-no-card check. Never throws. No key = log and skip, so preview/dev/tests pass.
 */
export async function syncRcgBoardAlerts(
  q: Query | null,
  env: Env = process.env,
  opts: {
    now?: Date
    state?: typeof rcgAlertState
    sink?: Sink
    runPath?: typeof runAlertPathChecks
  } = {},
): Promise<BoardSyncResult> {
  try {
    if (inTest() && !opts.sink && !opts.runPath) return { ok: true, skipped: 'test', filed: 0, alertPath: null }
    if (!hasBoardKey(env)) {
      console.info('[board-notify] HSKRG_AGENT_API_KEY is not set; Staff alerts are not filed to the board.')
      return { ok: true, skipped: 'no-key', filed: 0, alertPath: null }
    }
    initBoardNotifySink()
    const state = await (opts.state || rcgAlertState)(q, env, opts.now?.getTime())
    const sink = opts.sink || defaultSink()
    let filed = 0
    for (const n of state.open) {
      await sink(
        rcgBoardAlert({
          brand: RCG_BOARD_BRAND,
          brandLabel: RCG_BOARD_LABEL,
          id: n.id,
          source: n.source,
          severity: n.severity,
          title: n.title,
          href: n.href,
        }) as Parameters<Sink>[0],
        opts.now,
      )
      filed += 1
    }
    const alertPath = await runAlertPathCheckOnce(RCG_BOARD_BRAND, RCG_BOARD_LABEL, async () => state.open.length, opts.runPath, opts.now)
    if (alertPath && !alertPath.ok) console.error('[alert-path]', RCG_BOARD_BRAND, 'check failed')
    return { ok: alertPath ? alertPath.ok : true, filed, alertPath }
  } catch (err) {
    console.error('[board-notify] sync failed', err instanceof Error ? err.message : 'failed')
    return { ok: true, filed: 0, alertPath: null }
  }
}
