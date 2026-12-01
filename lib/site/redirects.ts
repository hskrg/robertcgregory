/**
 * PLAT-667: permanent redirects for robertcgregory.com, one hop each (no chains).
 *
 * - /roles, /roles/ and /roles/* -> /find-projects (PLAT-669, Rob 12/1)
 * - /ai-jobs, /ai-jobs/ and /ai-jobs/* -> /ai-training (PLAT-670)
 * - /stack, /stack/ and /stack/* -> /platforms (Rob 12/1, kept)
 * - /ugc, /ugc/ and /ugc/* -> /ugc-work (PLAT-686, Rob 12/1: slugs match the nav labels)
 *
 * None of the old pages had sub-pages, and neither do the new ones, so a sub-path lands on the new
 * page itself instead of a 404 (PLAT-667 acceptance: no chains, no 404s).
 *
 * Next returns 308 for `permanent: true` and keeps the query string, so /roles?platform=micro1 lands
 * on /find-projects?platform=micro1 and /stack?category=ai-jobs on /platforms?category=ai-jobs.
 * The platforms filter keeps its internal values "ai-jobs" and "ugc": they are query keys, not page
 * paths, so /platforms?category=ugc and /stack?category=ugc keep working.
 *
 * Vercel: live, /roles/ still took 2 hops (the edge stripped the slash before Next's redirects ran).
 * So vercel.json "redirects" repeats every old path with explicit "/x", "/x/" and "/x/:path*"
 * sources. Vercel applies those at its edge, before the framework routes, so each old URL is one
 * 308 to its final page. The test keeps vercel.json and OLD_PATHS in sync. These rules below stay
 * for `next start` and any non-Vercel host.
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
  '/ugc': '/ugc-work',
}

/** PLAT-686: the vercel.json "redirects" entries for OLD_PATHS (the test compares them). */
export function vercelOldPathRedirects(): RcgRedirect[] {
  return Object.entries(OLD_PATHS).flatMap(([from, to]) =>
    [from, `${from}/`, `${from}/:path*`].map((source) => ({ source, destination: to, permanent: true as const })),
  )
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
