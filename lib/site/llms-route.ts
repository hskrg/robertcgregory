/** PLAT-649: /llms.txt and /llms-full.txt bodies from live posts. A read failure lists none. */
import { livePosts } from '@/lib/blog/public'
import { rcgLlmsFullTxt, rcgLlmsTxt } from './seo'

export async function llmsResponse(full: boolean): Promise<Response> {
  const posts = await livePosts().catch(() => [])
  const body = (full ? rcgLlmsFullTxt : rcgLlmsTxt)(posts)
  return new Response(body, {
    status: 200,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
