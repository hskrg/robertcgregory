/**
 * PLAT-871: Markdown versions of the public pages (/index.md, /about.md, /blog/<post>.md), the
 * same mirror the other brands publish (PLAT-626) for AI tools. The body is converted from the
 * page's own HTML, so it always matches what a visitor sees. A noindex page (an empty /blog) and
 * anything under Staff, the APIs or the tracked /go links never gets one.
 */
import { SITE_ORIGIN } from './pages'

/** next.config rewrites: /index.md and /<path>.md go to the app/md route. */
export function rcgMarkdownRewrites(): { source: string; destination: string }[] {
  return [
    { source: '/index.md', destination: '/md/index' },
    { source: '/:path((?!api/|staff|_next/|go/|md/)[a-z0-9/-]+)\\.md', destination: '/md/:path' },
  ]
}

const PAGE = /^\/(?:|ai-training|ugc-work|find-projects|platforms|about|blog(?:\/[a-z0-9][a-z0-9-]{0,120})?)$/

/** Only the public pages in the sitemap, and live blog posts. */
export function markdownPageAllowed(path: string): boolean {
  return PAGE.test(path)
}

/**
 * Where the route reads the page's HTML from. Never taken from a Host header a caller controls:
 * the live site, this machine in development, or this deploy's own Vercel address.
 */
export function markdownOrigin(hostname: string, requestOrigin: string, env: Record<string, string | undefined> = process.env): string {
  const h = hostname.toLowerCase()
  if (h === 'localhost' || h === '127.0.0.1') return requestOrigin
  const own = env.VERCEL_URL?.trim().toLowerCase()
  if (own && h === own) return `https://${own}`
  return SITE_ORIGIN
}
