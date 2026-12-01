/**
 * PLAT-576: robertcgregory.com/roles renders only approved roles, with the disclosure on the page
 * and next to every Apply button, links only from the /go map or saved links, and copy that
 * passes the rules. Staff APIs are owners only. No database and no network here.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import '../test/react-global'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NextRequest } from 'next/server'
import { referralCopyRules } from '@hskrg/rcg'
import { RolesView } from '@/components/site/views/roles-view'
import { ROLES_CTA_DISCLOSURE, ROLES_DISCLOSURE, ROLES_EMPTY, roleCopyProblems } from '@/lib/roles/copy'
import { parseRoleFilters, publicRoles } from '@/lib/roles/public'
import { GO_LINKS } from '@/lib/site/go-links'
import { NAV_LINKS, SITE_ORIGIN } from '@/lib/site/pages'
import { rolesAdd, rolesCron, rolesGet, rolesSave, rolesSyncNow } from '@/lib/staff/roles-api'
import { SESSION_COOKIE, signSession } from '@/lib/staff/session'
import { role } from '@/lib/roles/test-fixtures'

delete process.env.RCG_DATABASE_URL
delete process.env.DATABASE_URL

const text = (markup: string) =>
  markup.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#x27;|&apos;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ')

const ctx = {
  jobLinks: [
    { id: 'rjl_t', program: 'turing', jobTitle: 'Backend', url: 'https://work.turing.com/r/abc', note: '', active: true, createdBy: '', createdAt: '' },
  ],
}
const ROWS = [
  role({ id: 'live-micro1', title: 'Python Reviewer', candidatePay: 'USD 40 to 60 per hour', paySourceUrl: 'https://jobs.micro1.ai/post/abc123' }),
  role({ id: 'live-turing', platform: 'turing', externalId: null, linkKind: 'job_link', linkRef: 'rjl_t', title: 'Backend Engineer Projects' }),
  role({ id: 'live-ugc', type: 'ugc', platform: 'sideshift', externalId: null, linkKind: 'go', linkRef: 'sideshift', title: 'Short Product Videos', domain: 'Generalist', payoutText: 'Flat fee per video, set by each brand' }),
  role({ id: 'pending', status: 'pending_approval', title: 'Pending Role Title' }),
  role({ id: 'needs', status: 'needs_link', platform: 'mercor', linkKind: '', linkRef: '', title: 'Mercor Role Title' }),
  role({ id: 'archived', status: 'archived', title: 'Archived Role Title' }),
]
const render = (sp: Record<string, string> = {}, rows = ROWS) =>
  renderToStaticMarkup(createElement(RolesView, { roles: publicRoles(rows, ctx), filters: parseRoleFilters(sp) }))

test('PLAT-576: /roles renders only approved roles', () => {
  const html = render()
  const ids = [...html.matchAll(/data-role="([^"]+)"/g)].map((m) => m[1])
  assert.deepEqual(ids, ['live-micro1', 'live-turing', 'live-ugc'])
  for (const hidden of ['Pending Role Title', 'Mercor Role Title', 'Archived Role Title']) assert.ok(!text(html).includes(hidden), hidden)
  assert.equal([...html.matchAll(/<h1[^>]*>/g)].length, 1)
  assert.match(text(render({}, [])), new RegExp(ROLES_EMPTY.slice(0, 30)))
})

test('PLAT-576: disclosure at the top and bottom and next to every Apply button', () => {
  const html = render()
  const t = text(html)
  assert.equal(t.split(ROLES_DISCLOSURE).length - 1, 2)
  const ctas = [...html.matchAll(/<a\b[^>]*class="button"[^>]*>/g)]
  assert.equal(ctas.length, 3)
  assert.equal(t.split(ROLES_CTA_DISCLOSURE).length - 1, 3)
  assert.match(t, /Disclosure: some links on this site are referral links\./, 'site footer')
})

test('PLAT-576: every Apply link is from the /go map or a saved link, and is rel="sponsored nofollow"', () => {
  const html = render()
  const ctas = [...html.matchAll(/<a\b[^>]*class="button"[^>]*href="([^"]+)"[^>]*>|<a\b[^>]*href="([^"]+)"[^>]*class="button"[^>]*>/g)]
  const hrefs = ctas.map((m) => (m[1] || m[2]).replace(/&amp;/g, '&'))
  assert.equal(hrefs.length, 3)
  for (const m of html.matchAll(/<a\b[^>]*class="button"[^>]*>/g)) assert.match(m[0], /rel="sponsored nofollow/)
  for (const h of hrefs) {
    if (h.startsWith('/go/')) {
      assert.ok(Object.prototype.hasOwnProperty.call(GO_LINKS, h.slice(4)), h)
      continue
    }
    const u = new URL(h)
    const saved = ctx.jobLinks.some((j) => j.url === h)
    const micro1Role = u.hostname === 'jobs.micro1.ai' && /^\/post\/[A-Za-z0-9_-]+$/.test(u.pathname) && u.searchParams.has('referralCode')
    assert.ok(saved || micro1Role, `link not from the map or a saved link: ${h}`)
  }
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) assert.match(m[0], /noopener noreferrer/)
  assert.ok(hrefs.includes('/go/sideshift'))
  assert.ok(hrefs.includes('https://work.turing.com/r/abc'))
})

test('PLAT-576: /roles copy holds the rules (first person singular, no bonus, no promises, no dashes, no internal names)', () => {
  const t = text(render())
  assert.deepEqual(referralCopyRules(t), [])
  // Money shows only as the official listed pay.
  const withoutPay = t.replace(/USD 40 to 60 per hour/g, '')
  assert.deepEqual(roleCopyProblems(withoutPay), [])
  assert.doesNotMatch(t, /get hired|guarantee|top earner|\bwe\b|\bour\b|\bus\b|RCG|HSKRG|Business Rocket/i)
  assert.match(t, /Pay \(as listed\): USD 40 to 60 per hour/)
  assert.ok(!/<img\b/.test(render().replace(/<img[^>]*alt="RG crest"[^>]*>/g, '')), 'no company logos')
})

test('PLAT-576: filters narrow the list; nav links /roles; metadata has the canonical and stays noindex while empty', async () => {
  assert.deepEqual([...render({ platform: 'turing' }).matchAll(/data-role="([^"]+)"/g)].map((m) => m[1]), ['live-turing'])
  assert.deepEqual([...render({ type: 'ugc' }).matchAll(/data-role="([^"]+)"/g)].map((m) => m[1]), ['live-ugc'])
  assert.match(text(render({ platform: 'outlier' })), /No roles match those filters\./)
  assert.ok(NAV_LINKS.some((l) => l.href === '/roles'))
  const { generateMetadata } = await import('./roles/page')
  const md = await generateMetadata()
  assert.equal(md.alternates?.canonical, `${SITE_ORIGIN}/roles`)
  assert.deepEqual(md.robots, { index: false, follow: true })
})

const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const req = (path: string, method = 'GET', who?: string, headers: Record<string, string> = {}) =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), {
    method,
    headers: { ...(who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}` } : {}), 'content-type': 'application/json', ...headers },
    body: method === 'GET' ? undefined : '{}',
  })

test('PLAT-576: Roles desk APIs are owners only, and Connecting soon without the database', async () => {
  const noFetch = async () => {
    throw new Error('no network in tests')
  }
  const handlers = [
    (r: NextRequest) => rolesGet(r, env, null),
    (r: NextRequest) => rolesAdd(r, env, null),
    (r: NextRequest) => rolesSave(r, env, null),
    (r: NextRequest) => rolesSyncNow(r, env, null, noFetch),
  ]
  for (const h of handlers) {
    assert.equal((await h(req('/api/staff/roles', 'POST'))).status, 401)
    assert.equal((await h(req('/api/staff/roles', 'POST', 'someone@example.com'))).status, 403)
    const r = await h(req('/api/staff/roles', 'POST', 'rob@example.com'))
    assert.equal(r.status, 503)
    assert.match(String(((await r.json()) as { error: string }).error), /Roles is not connected to RCG data yet/)
  }
})

test('PLAT-576: the cron route does nothing without CRON_SECRET, and refuses a wrong secret', async () => {
  const noFetch = async () => {
    throw new Error('no network in tests')
  }
  assert.equal((await rolesCron(req('/api/cron/sync-roles'), {}, null, noFetch)).status, 503)
  const withSecret = { CRON_SECRET: 'abc123secret' }
  assert.equal((await rolesCron(req('/api/cron/sync-roles'), withSecret, null, noFetch)).status, 401)
  assert.equal((await rolesCron(req('/api/cron/sync-roles', 'GET', undefined, { authorization: 'Bearer wrong' }), withSecret, null, noFetch)).status, 401)
  assert.equal((await rolesCron(req('/api/cron/sync-roles', 'GET', undefined, { authorization: 'Bearer abc123secret' }), withSecret, null, noFetch)).status, 503)
})
