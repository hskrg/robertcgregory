/** PLAT-871: the Markdown mirror (/index.md, /<page>.md) and the home title. */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { serveMarkdownForPage } from '@hskrg/seo'
import { markdownOrigin, markdownPageAllowed, rcgMarkdownRewrites } from './markdown'

test('only public pages and blog posts get a Markdown version; Staff, APIs and /go never do', () => {
  for (const p of ['/', '/about', '/ai-training', '/ugc-work', '/find-projects', '/platforms', '/blog', '/blog/my-first-post']) assert.equal(markdownPageAllowed(p), true, p)
  for (const p of ['/staff', '/staff/seo', '/api/health', '/go/x', '/md/index', '/blog/a/b', '/about/', '/About', '/../etc', '/blog/..', '']) assert.equal(markdownPageAllowed(p), false, p)
})

test('rewrites: /index.md and /<page>.md go to /md; Staff, API, build and /go paths are left alone', () => {
  const rules = rcgMarkdownRewrites()
  assert.deepEqual(rules[0], { source: '/index.md', destination: '/md/index' })
  const m = rules[1].source.match(/^\/:path\((.*)\)\\\.md$/)
  assert.ok(m)
  const re = new RegExp(`^/(${m![1]})\\.md$`)
  for (const p of ['/about.md', '/blog/my-post.md', '/find-projects.md']) assert.ok(re.test(p), p)
  for (const p of ['/staff/seo.md', '/api/x.md', '/_next/a.md', '/go/x.md', '/md/about.md', '/About.md', '/a..b.md']) assert.equal(re.test(p), false, p)
})

test('the HTML is read from the live site, this machine, or this deploy only: never from a caller-chosen host', () => {
  assert.equal(markdownOrigin('robertcgregory.com', 'https://robertcgregory.com', {}), 'https://robertcgregory.com')
  assert.equal(markdownOrigin('evil.example', 'https://evil.example', {}), 'https://robertcgregory.com')
  assert.equal(markdownOrigin('localhost', 'http://localhost:3000', {}), 'http://localhost:3000')
  assert.equal(markdownOrigin('rcg-abc.vercel.app', 'https://rcg-abc.vercel.app', { VERCEL_URL: 'rcg-abc.vercel.app' }), 'https://rcg-abc.vercel.app')
  assert.equal(markdownOrigin('other.vercel.app', 'https://other.vercel.app', { VERCEL_URL: 'rcg-abc.vercel.app' }), 'https://robertcgregory.com')
})

test('the Markdown body comes from the page HTML; a noindex page or a missing page gets none', async () => {
  const html = (robots = '') => `<!doctype html><html><head><title>About · Rob Gregory</title><meta name="description" content="Who I am."><link rel="canonical" href="https://robertcgregory.com/about">${robots}</head><body><main><h1>About me</h1><p>I document the platforms I use.</p></main></body></html>`
  const serve = (body: string, status = 200) => serveMarkdownForPage({ origin: 'https://robertcgregory.com', path: '/about', fetchImpl: (async () => new Response(body, { status, headers: { 'content-type': 'text/html' } })) as typeof fetch })
  const ok = await serve(html())
  assert.equal(ok.status, 200)
  assert.match(ok.headers.get('content-type') || '', /text\/markdown/)
  assert.match(ok.headers.get('link') || '', /<https:\/\/robertcgregory\.com\/about>; rel="canonical"/)
  const md = await ok.text()
  assert.match(md, /About me/)
  assert.match(md, /I document the platforms I use\./)
  assert.equal((await serve(html('<meta name="robots" content="noindex, follow">'))).status, 404)
  assert.equal((await serve('gone', 404)).status, 404)
})

test('home title is long enough for the SEO desk title checks and says who I am', () => {
  const layout = readFileSync(join(import.meta.dirname, '..', '..', 'app', 'layout.tsx'), 'utf8')
  const title = layout.match(/default: "([^"]+)"/)![1]
  assert.ok(title.length >= 30 && title.length <= 60, String(title.length))
  assert.match(title, /^Rob Gregory/)
  assert.match(layout, /template: "%s · Rob Gregory"/)
})
