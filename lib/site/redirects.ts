/**
 * PLAT-667: permanent redirects for robertcgregory.com, one hop each (no chains).
 *
 * - /roles, /roles/ and /roles/* -> /find-projects (PLAT-669, Rob 12/1)
 * - /ai-jobs, /ai-jobs/ and /ai-jobs/* -> /ai-training (PLAT-670)
 * - /stack, /stack/ and /stack/* -> /platforms (Rob 12/1, kept)
 *
 * None of the old pages had sub-pages, and neither do the new ones, so a sub-path lands on the new
 * page itself instead of a 404 (PLAT-667 acceptance: no chains, no 404s).
 *
 * Next returns 308 for `permanent: true` and keeps the query string, so /roles?platform=micro1 lands
 * on /find-projects?platform=micro1 and /stack?category=ai-jobs on /platforms?category=ai-jobs.
 * The platforms filter keeps its internal value "ai-jobs": it is a query key, not a page path.
 *
 * next.config.ts sets skipTrailingSlashRedirect, so the trailing-slash strip Next would normally
 * run first is the last rule here instead. That way /roles/ goes straight to /find-projects.
 */
export type RcgRedirect = { source: string; destination: string; permanent: true }

/** Old path -> new path. A destination is never itself an old path (checked in the tests). */
export const OLD_PATHS: Readonly<Record<string, string>> = {
  '/roles': '/find-projects',
  '/ai-jobs': '/ai-training',
  '/stack': '/platforms',
}

export function rcgRedirects(): RcgRedirect[] {
  const out: RcgRedirect[] = []
  for (const [from, to] of Object.entries(OLD_PATHS)) {
    out.push({ source: from, destination: to, permanent: true })
    out.push({ source: `${from}/`, destination: to, permanent: true })
    out.push({ source: `${from}/:path+`, destination: to, permanent: true })
  }
  // Same as Next's built-in trailing-slash strip (trailingSlash: false), now after the old paths.
  out.push({ source: '/:path+/', destination: '/:path+', permanent: true })
  return out
}
