/**
 * PLAT-1097: the headless browser behind the RCG SEO final QA before / after screenshots (a copy of Business Rocket PLAT-1073 lib/seo/seo-screenshotter.ts).
 *
 * Runtime decision: RCG (like BR) runs on Vercel serverless functions, which have no browser. The screenshots are taken in the
 * same function by playwright-core driving @sparticuz/chromium (a Chromium build packed for AWS Lambda / Vercel; its
 * binary ships inside the npm package, so nothing is downloaded at run time). Why this and not a screenshot endpoint on
 * the AuraFlux Render API: no second service, no new shared secret or env var, no cross-repo deploy, and a failed
 * capture stays inside the one cron run that needs it. Locally (and in CI) CHROME_PATH points at a system Chrome, or
 * Playwright's own Chromium is used when installed.
 *
 * The capture loop is the shared one (@hskrg/seo/final-qa playwrightSeoScreenshotter), with the launch args
 * @sparticuz/chromium needs on a serverless host (the shared one takes no args yet). A page that does not load
 * throws, which the QA reads as missing screenshots (status 'error': it blocks, never a pass).
 * Tests replace this whole module (mock.module) with a fake; nothing here is a test seam.
 */
import type { SeoQaViewport, SeoScreenshot, SeoScreenshotTarget, SeoScreenshotter } from '@hskrg/seo/final-qa'

type PwPage = {
  goto(url: string, o: Record<string, unknown>): Promise<{ status(): number } | null>
  setContent(html: string, o: Record<string, unknown>): Promise<void>
  waitForTimeout(ms: number): Promise<void>
  screenshot(o: Record<string, unknown>): Promise<Uint8Array>
}
type PwBrowser = {
  newContext(o: Record<string, unknown>): Promise<{ newPage(): Promise<PwPage>; close(): Promise<void> }>
  close(): Promise<void>
}

export type ChromiumLaunch = { executablePath?: string; args?: string[]; source: 'CHROME_PATH' | '@sparticuz/chromium' | 'playwright' }

/** True on a serverless host (Vercel or AWS Lambda), where only @sparticuz/chromium can run. */
export function onServerlessHost(env: Record<string, string | undefined> = process.env): boolean {
  return Boolean(env.VERCEL || env.AWS_LAMBDA_FUNCTION_NAME)
}

/** Where the browser comes from: CHROME_PATH, else @sparticuz/chromium on a serverless host, else Playwright's own. */
export async function chromiumLaunch(env: Record<string, string | undefined> = process.env): Promise<ChromiumLaunch> {
  const chromePath = String(env.CHROME_PATH || '').trim()
  if (chromePath) return { executablePath: chromePath, source: 'CHROME_PATH' }
  if (onServerlessHost(env)) {
    const mod = (await import('@sparticuz/chromium')) as unknown as { default: { executablePath(): Promise<string>; args: string[] } }
    const chromium = mod.default
    return { executablePath: await chromium.executablePath(), args: chromium.args, source: '@sparticuz/chromium' }
  }
  return { source: 'playwright' }
}

function toBase64(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString('base64')
}

/** RCG production screenshotter (headless Chromium). One browser per capture call; every viewport in its own context. */
export function rcgSeoScreenshotter(o: { settleMs?: number; timeoutMs?: number; env?: Record<string, string | undefined> } = {}): SeoScreenshotter {
  return {
    async capture(target: SeoScreenshotTarget, viewports: readonly SeoQaViewport[]): Promise<SeoScreenshot[]> {
      const { chromium } = (await import('playwright-core')) as unknown as { chromium: { launch(o: Record<string, unknown>): Promise<PwBrowser> } }
      const launch = await chromiumLaunch(o.env ?? process.env)
      const browser = await chromium.launch({
        headless: true,
        ...(launch.executablePath ? { executablePath: launch.executablePath } : {}),
        ...(launch.args ? { args: launch.args } : {}),
      })
      const timeout = o.timeoutMs ?? 45_000
      try {
        const out: SeoScreenshot[] = []
        for (const v of viewports) {
          const ctx = await browser.newContext({ viewport: { width: v.width, height: v.height }, isMobile: Boolean(v.mobile), deviceScaleFactor: 1 })
          try {
            const page = await ctx.newPage()
            if (target.kind === 'url') {
              const res = await page.goto(target.url, { waitUntil: 'networkidle', timeout })
              if (!res || res.status() >= 400) throw new Error(`HTTP ${res ? res.status() : '?'} for ${target.url.slice(0, 120)}`)
            } else {
              // Load the site origin first so the template's relative CSS and images resolve, then the preview HTML.
              await page.goto(target.baseUrl, { waitUntil: 'domcontentloaded', timeout }).catch(() => null)
              await page.setContent(target.html, { waitUntil: 'networkidle', timeout })
            }
            await page.waitForTimeout(o.settleMs ?? 1500)
            const buf = await page.screenshot({ type: 'png', fullPage: false })
            out.push({ viewport: v.name, mimeType: 'image/png', base64: toBase64(buf) })
          } finally {
            await ctx.close().catch(() => undefined)
          }
        }
        return out
      } finally {
        await browser.close().catch(() => undefined)
      }
    },
  }
}
