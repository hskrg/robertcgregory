/**
 * PLAT-649: robertcgregory.com pairs with the other brands on security headers, robots, llms.txt,
 * JSON-LD, health and IndexNow, and RCG Staff has the Health desk.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { AI_SEARCH_BOT_USER_AGENTS } from '@hskrg/seo'
import { rcgCsp, rcgHeaderRules, rcgSecurityHeaders } from './security-headers'
import { RCG_LLMS_OFFER, jsonLdScript, personJsonLd, rcgLlmsFullTxt, rcgLlmsTxt, rcgRobots, topPostsForLlms, websiteJsonLd } from './seo'
import { HEALTH_PROBES, rcgHealth, rcgSettingsChecks } from './health'
import { pingRcgIndexNow } from './indexnow'

test('every response sends the fleet security headers; production CSP has no eval and upgrades http', () => {
  const keys = rcgSecurityHeaders().map((h) => h.key)
  for (const k of ['X-Frame-Options', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy', 'Strict-Transport-Security', 'Content-Security-Policy']) assert.ok(keys.includes(k), k)
  const csp = rcgCsp()
  assert.match(csp, /frame-ancestors 'none'/)
  assert.match(csp, /object-src 'none'/)
  assert.match(csp, /upgrade-insecure-requests/)
  assert.doesNotMatch(csp, /unsafe-eval/)
  assert.match(rcgCsp(true), /unsafe-eval/)
  assert.doesNotMatch(rcgCsp(true), /upgrade-insecure-requests/)
  const rules = rcgHeaderRules()
  assert.equal(rules[0].source, '/:path*')
  for (const src of ['/staff/:path*', '/api/staff/:path*']) {
    assert.match(rules.find((r) => r.source === src)!.headers.find((h) => h.key === 'X-Robots-Tag')!.value, /noindex/)
  }
})

test('robots: shared marketing pattern, AI search bots allowed, and no group opens /staff, /api or /go', () => {
  const r = rcgRobots()
  assert.equal(r.sitemap, 'https://robertcgregory.com/sitemap.xml')
  const rules = Array.isArray(r.rules) ? r.rules : [r.rules]
  const agents = rules.map((x) => x.userAgent)
  for (const bot of AI_SEARCH_BOT_USER_AGENTS) assert.ok(agents.includes(bot), bot)
  for (const rule of rules) {
    const dis = ([] as string[]).concat(rule.disallow ?? [])
    for (const p of ['/staff', '/api/', '/go/']) assert.ok(dis.includes(p), `${String(rule.userAgent)} must disallow ${p}`)
    assert.equal(rule.allow, '/')
  }
})

const posts = [
  { slug: 'old', title: 'Old post', date: '2026-10-01', updatedAt: '2026-10-01T00:00:00Z' },
  { slug: 'new', title: 'New post', date: '2026-11-20', updatedAt: '2026-11-21T00:00:00Z' },
]

test('llms.txt: Rob in the first person, the sitemap pages (Find projects always, blog only when live), top posts newest first', () => {
  const empty = rcgLlmsTxt([])
  assert.match(empty, /^# Rob Gregory/)
  assert.match(empty, /https:\/\/robertcgregory\.com\/platforms\n/)
  assert.match(empty, /- Find projects: https:\/\/robertcgregory\.com\/find-projects\n/)
  assert.match(empty, /https:\/\/robertcgregory\.com\/ai-training\n/)
  assert.doesNotMatch(empty, /\/blog|\/roles|\/ai-jobs|\/stack/)
  const full = rcgLlmsTxt(posts)
  assert.match(full, /- Blog: https:\/\/robertcgregory\.com\/blog\n/)
  assert.deepEqual(topPostsForLlms(posts).map((p) => p.slug), ['new', 'old'])
  assert.ok(full.indexOf('New post') < full.indexOf('Old post'))
  assert.match(rcgLlmsFullTxt(posts), /# Referral disclosure/)
  for (const text of [full, rcgLlmsFullTxt(posts), RCG_LLMS_OFFER]) {
    assert.doesNotMatch(text, /\b(we|our|us)\b/i, 'RCG is Rob personally: never we, our or us')
    assert.doesNotMatch(text, /[–—]/, 'no em or en dashes')
  }
})

test('Person and WebSite JSON-LD link by @id and escape < for inline scripts', () => {
  const p = personJsonLd()
  const w = websiteJsonLd()
  assert.equal(p['@type'], 'Person')
  assert.equal(p.name, 'Rob Gregory')
  assert.deepEqual(w.publisher, { '@id': p['@id'] })
  assert.doesNotMatch(jsonLdScript({ x: '</script>' }), /<\/script>/)
})

test('health: no database is ok (skipped); a failing table is 503 material; output has no secrets', async () => {
  const none = await rcgHealth(null)
  assert.equal(none.ok, true)
  assert.equal(none.service, 'rcg')
  assert.equal(none.socialDesk, 'skipped')
  const seen: string[] = []
  const bad = await rcgHealth(async (sql: string) => {
    seen.push(sql)
    if (sql === HEALTH_PROBES.blog) throw Object.assign(new Error('password=secret'), { code: '42501' })
    return { rows: [] }
  })
  assert.equal(bad.ok, false)
  assert.equal(bad.blog, 'error')
  assert.equal(bad.socialDesk, 'ok')
  assert.equal(seen.length, 3)
  assert.doesNotMatch(JSON.stringify(bad), /secret|42501/)
})

test('Health desk settings: present or missing, never the value', () => {
  const env = { RCG_DATABASE_URL: 'postgres://rcg_staff:pw@db/x', RCG_STAFF_OWNERS: 'rob@x', INDEXNOW_KEY: 'nothex' }
  const checks = rcgSettingsChecks(env)
  assert.equal(checks.find((c) => c.id === 'database')!.ok, true)
  assert.equal(checks.find((c) => c.id === 'handoff')!.ok, false)
  assert.equal(checks.find((c) => c.id === 'indexnow')!.ok, false)
  assert.doesNotMatch(JSON.stringify(checks), /pw@|rob@x|nothex/)
})

test('IndexNow: no key, nothing sent; only robertcgregory.com URLs go out', async () => {
  const calls: unknown[] = []
  const ping = (async (input: unknown) => {
    calls.push(input)
    return { ok: true, status: 200, submitted: 1 }
  }) as never
  assert.equal(await pingRcgIndexNow(['https://robertcgregory.com/blog/a'], {}, ping), false)
  assert.equal(calls.length, 0)
  const key = 'a'.repeat(32)
  assert.equal(await pingRcgIndexNow(['https://robertcgregory.com/blog/a', 'https://evil.example/x'], { INDEXNOW_KEY: key, SEO_PRODUCTION_ENABLED: 'true', SEO_SITE_WRITES_PAUSED: 'false' }, ping), true)
  assert.deepEqual(calls, [{ host: 'robertcgregory.com', key, urlList: ['https://robertcgregory.com/blog/a'] }])
})
