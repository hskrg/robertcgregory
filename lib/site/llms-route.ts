/** PLAT-649: /llms.txt and /llms-full.txt bodies from live posts and roles. A read failure lists none. */
import { livePosts } from '@/lib/blog/public'
import { liveRoles } from '@/lib/roles/public'
import { rcgLlmsFullTxt, rcgLlmsTxt } from './seo'

export async function llmsResponse(full: boolean): Promise<Response> {
  const [posts, roles] = await Promise.all([livePosts().catch(() => []), liveRoles().catch(() => [])])
  const body = (full ? rcgLlmsFullTxt : rcgLlmsTxt)(posts, { rolesLive: roles.length > 0 })
  return new Response(body, {
    status: 200,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
