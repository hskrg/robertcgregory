/**
 * PLAT-1067 / PLAT-1068 for the RCG SEO desk: the SEO kill switch, the site-write pause, the first-error
 * stop on a vendor 401/403/429, and the Google reconnect flag.
 *
 * Kill switch (SEO_PRODUCTION_ENABLED, exactly "true") and site-write pause (SEO_SITE_WRITES_PAUSED, exactly
 * "false"): the flags, the errors and the deep backstops live in @hskrg/seo (seo-production-switch.ts). This
 * file only turns a stop into the 423 a Staff screen shows as its banner.
 *
 * First-error stop: every outside call of one run (the weekly cron, or one Staff action) goes through ONE
 * SeoRunGuard. The first 401, 403 or 429 from Google (Search Console, Analytics, the token endpoint),
 * PageSpeed, or Business Rocket's Google proxy trips it: that call throws, every later vendor call in the
 * same run is refused before it is sent, and the run files ONE board card. RCG has no DataForSEO and no
 * OpenAI in its SEO paths, so there is no spend ledger here.
 *
 * Reconnect: a Google invalid_grant or a Google 401 means the saved sign-in is dead. That sets
 * desk.googleReconnect on the one RCG workspace, later runs make no Google call until Google is connected
 * again, and one NEEDS_HUMAN card names the exact step. The card is filed only when the flag is first set.
 */
import { NextResponse } from 'next/server'
import { SEO_PAUSED_HTTP_STATUS, SeoProductionDisabledError, isSeoPausedError, seoPausedBody, seoProductionGate } from '@hskrg/seo'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'no-store' }

/** 423 with the banner when SEO production is off (one log line), else null. Use before any read, write or call. */
export function seoProductionOff(where: string, env: Env): NextResponse | null {
  if (seoProductionGate(where, { env })) return null
  return NextResponse.json(seoPausedBody(new SeoProductionDisabledError(where)), { status: SEO_PAUSED_HTTP_STATUS, headers: NO_STORE })
}

/** 423 with the banner for a stop error a deep backstop threw, else null (the caller handles other errors). */
export function seoPausedResponse(err: unknown): NextResponse | null {
  return isSeoPausedError(err) ? NextResponse.json(seoPausedBody(err), { status: SEO_PAUSED_HTTP_STATUS, headers: NO_STORE }) : null
}

// ------------------------------------------------------------------------------------------ first-error stop

export type SeoVendor = 'google' | 'pagespeed' | 'business-rocket'
/** The statuses that stop the whole run at once (no retry, no continue-on-error). */
export const SEO_STOP_STATUSES: readonly number[] = [401, 403, 429]

export type SeoVendorStop = {
  vendor: SeoVendor
  status: number
  /** Which call: host and path only, never a query string, a token or a key. */
  call: string
  /** Google refused the saved sign-in (invalid_grant, or a 401 from Google): Google must be connected again. */
  needsReconnect: boolean
  /** True when the Google answer came through Business Rocket's connection. */
  viaBusinessRocket: boolean
}

export class SeoVendorStopError extends Error {
  readonly code = 'seo_vendor_stop'
  constructor(readonly stop: SeoVendorStop, readonly first: boolean) {
    super(
      first
        ? `${vendorLabel(stop)} answered ${stop.status} on ${stop.call}. This run stopped at that call; nothing else was sent.`
        : `Not sent: this run already stopped after ${vendorLabel(stop)} answered ${stop.status}.`,
    )
    this.name = 'SeoVendorStopError'
  }
}

export function isSeoVendorStopError(err: unknown): err is SeoVendorStopError {
  return Boolean(err && typeof err === 'object' && (err as { code?: unknown }).code === 'seo_vendor_stop')
}

function vendorLabel(s: Pick<SeoVendorStop, 'vendor' | 'viaBusinessRocket'>): string {
  if (s.vendor === 'pagespeed') return 'PageSpeed'
  if (s.vendor === 'business-rocket') return "Business Rocket's Google proxy"
  return s.viaBusinessRocket ? 'Google (through Business Rocket)' : 'Google'
}

const TOKEN_URL = 'https://oauth2.googleapis.com/token'

/** The vendor for one URL, or null for a call that is not a vendor (my own site). */
export function seoVendorOf(url: string, env: Env): SeoVendor | null {
  let u: URL
  try {
    u = new URL(url)
  } catch {
    return null
  }
  if (/(^|\.)googleapis\.com$/i.test(u.hostname) && u.pathname.startsWith('/pagespeedonline/')) return 'pagespeed'
  if (/(^|\.)(googleapis|google)\.com$/i.test(u.hostname)) return 'google'
  const br = (env.BR_SEO_PROXY_URL?.trim() || 'https://businessrocket.ai').replace(/\/$/, '')
  try {
    if (u.origin === new URL(br).origin && u.pathname.startsWith('/api/internal/seo/')) return 'business-rocket'
  } catch {
    /* a bad BR_SEO_PROXY_URL is not a vendor */
  }
  return null
}

const callOf = (url: string) => {
  try {
    const u = new URL(url)
    return `${u.host}${u.pathname}`.slice(0, 160)
  } catch {
    return 'unknown'
  }
}

/**
 * One run's guard. `fetch(real)` gives the fetch every outside call of the run uses; `observe` is for answers
 * that do not pass through a fetch (Google's status forwarded by Business Rocket). `stop` is the first stop.
 */
export type SeoRunGuard = {
  readonly stop: SeoVendorStop | null
  /** Outside calls actually sent to a vendor in this run. */
  readonly vendorCalls: number
  fetch: (real?: typeof fetch) => typeof fetch
  observe: (input: { vendor: SeoVendor; status: number; url: string; viaBusinessRocket?: boolean; invalidGrant?: boolean }) => void
  /** Throws the stop error when the run has stopped (a deep step checks this before it saves). */
  assertRunning: () => void
}

export function createSeoRunGuard(env: Env): SeoRunGuard {
  let stop: SeoVendorStop | null = null
  let vendorCalls = 0
  const trip = (s: SeoVendorStop): never => {
    if (!stop) {
      stop = s
      throw new SeoVendorStopError(s, true)
    }
    throw new SeoVendorStopError(stop, false)
  }
  const guard: SeoRunGuard = {
    get stop() {
      return stop
    },
    get vendorCalls() {
      return vendorCalls
    },
    assertRunning() {
      if (stop) throw new SeoVendorStopError(stop, false)
    },
    observe({ vendor, status, url, viaBusinessRocket = false, invalidGrant = false }) {
      if (!SEO_STOP_STATUSES.includes(status) && !invalidGrant) return
      // A Google 401 or invalid_grant is a dead sign-in. Business Rocket's own 401 is its key, not Google.
      const needsReconnect = vendor === 'google' && (status === 401 || invalidGrant)
      trip({ vendor, status, call: callOf(url), needsReconnect, viaBusinessRocket })
    },
    fetch(real = fetch) {
      return (async (input: string | URL | Request, init?: RequestInit) => {
        const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url
        const vendor = seoVendorOf(url, env)
        if (!vendor) return real(input, init)
        // After the first stop nothing else goes out in this run.
        guard.assertRunning()
        vendorCalls += 1
        const res = await real(input, init)
        let invalidGrant = false
        if (vendor === 'google' && url.startsWith(TOKEN_URL) && res.status === 400) {
          const body = (await res.clone().json().catch(() => null)) as { error?: string } | null
          invalidGrant = body?.error === 'invalid_grant'
        }
        guard.observe({ vendor, status: res.status, url, invalidGrant })
        return res
      }) as typeof fetch
    },
  }
  return guard
}

// --------------------------------------------------------------------------------------------- the cards

export type SeoStopCard = { id: string; title: string; severity: 'error' | 'warning'; href: string; needsHuman: boolean }

export const SEO_RECONNECT_CARD_ID = 'seo-google-reconnect'
export const SEO_VENDOR_STOP_CARD_ID = 'seo-vendor-stop'

/** The exact step that makes Google work again for this workspace. */
export function seoReconnectStep(viaBusinessRocket: boolean): string {
  return viaBusinessRocket
    ? "Business Rocket's Google sign-in was refused. On Business Rocket Staff, open SEO, Integrations, and click Reconnect Google with the account that has robertcgregory.com in Search Console; then on robertcgregory.com/staff/seo, Overview, click Re-check."
    : 'Google no longer accepts the saved Search Console sign-in. On robertcgregory.com/staff/seo, Overview, click Connect Google and sign in with the Google account that has robertcgregory.com in Search Console (Search Console and Analytics read-only).'
}

/** One card for one stop: the reconnect card (NEEDS_HUMAN, owner:rob) or the vendor stop card. */
export function seoStopCard(stop: SeoVendorStop, workspaceId: string, origin = 'https://robertcgregory.com'): SeoStopCard {
  const href = `${origin}/staff/seo`
  if (stop.needsReconnect) {
    return {
      id: `${SEO_RECONNECT_CARD_ID}:${workspaceId}`,
      title: `NEEDS_HUMAN owner:rob: reconnect Google for the RCG SEO desk (${workspaceId}). ${seoReconnectStep(stop.viaBusinessRocket)}`,
      severity: 'error',
      href,
      needsHuman: true,
    }
  }
  return {
    id: `${SEO_VENDOR_STOP_CARD_ID}:${stop.vendor}:${stop.status}`,
    title: `RCG SEO run stopped: ${vendorLabel(stop)} answered ${stop.status} on ${stop.call}. Nothing else was sent this run; the next run tries again.`,
    severity: 'error',
    href,
    needsHuman: false,
  }
}

export type SeoCardFiler = (card: SeoStopCard) => Promise<unknown>

/**
 * The card filer: RCG's one board path, the shared board-notify sink (createBoardAlertSink, from
 * @hskrg/social/server) onto the "Notifications: RCG" card, one line per card id. No key (preview, dev) or
 * a test: log and file nothing. Swappable for tests (seoStopCardDeps.file).
 */
export const seoStopCardDeps: { file: SeoCardFiler } = {
  file: async (card) => {
    const inTest = Boolean(process.env.NODE_TEST_CONTEXT) || process.env.NODE_ENV === 'test'
    if (inTest || !process.env.HSKRG_AGENT_API_KEY?.trim()) {
      console.warn('[seo-stop] board card not filed (no board key here):', card.id)
      return null
    }
    const { createBoardAlertSink } = await import('@hskrg/social/server')
    const { SITE_ORIGIN } = await import('@/lib/site/pages')
    const { RCG_BOARD_BRAND, RCG_BOARD_LABEL } = await import('@/lib/ops/board-notify-init')
    const sink = createBoardAlertSink({ staffOrigin: SITE_ORIGIN })
    return sink({ brand: RCG_BOARD_BRAND, brandLabel: RCG_BOARD_LABEL, id: card.id, source: 'seo', desk: 'SEO', severity: card.severity, title: card.title, href: card.href })
  },
}

/** File one card. Never throws: a board failure is logged and the stop itself still holds. */
export async function fileSeoStopCard(card: SeoStopCard, file: SeoCardFiler = seoStopCardDeps.file): Promise<boolean> {
  try {
    await file(card)
    return true
  } catch (err) {
    console.error('[seo-stop] board card failed', card.id, err instanceof Error ? err.message : 'failed')
    return false
  }
}
