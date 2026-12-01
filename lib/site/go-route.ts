import { goDestination } from './go-links'

const NOINDEX = 'noindex, nofollow'

/**
 * The /go/<slug> response (PLAT-553): 307 to a saved referral link for a listed slug, else 404.
 * 307 (not 308) so browsers do not cache the destination if a referral link changes.
 */
export function goResponse(slug: string): Response {
  const to = goDestination(slug)
  if (!to) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': NOINDEX, 'cache-control': 'no-store' },
    })
  }
  return new Response(null, {
    status: 307,
    headers: { location: to, 'x-robots-tag': NOINDEX, 'cache-control': 'no-store' },
  })
}
