/**
 * PLAT-576 / PLAT-669: robertcgregory.com/find-projects (was /roles) renders only approved roles,
 * with the long disclosure once at the top and the short one next to every Apply button, links only from the /go map or saved links, and copy that
 * passes the rules. Staff APIs are owners only. No database and no network here.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import '../test/react-global'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NextRequest } from 'next/server'
import { readFileSync } from 'node:fs'
import { referralCopyRules } from '@hskrg/rcg'
import { FindProjectsView } from '@/components/site/views/find-projects-view'
import { ROLES_CTA_DISCLOSURE, ROLES_DISCLOSURE, ROLES_EMPTY, ROLES_PAGE, roleCopyProblems } from '@/lib/roles/copy'
import { filterOptions, parseRoleFilters, publicRoles } from '@/lib/roles/public'
import { PUBLIC_ROLE_PATHS, revalidatePublicRoles } from '@/lib/roles/revalidate'
import { PROJECT_EXPECTATIONS } from '@/lib/site/copy'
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
  renderToStaticMarkup(createElement(FindProjectsView, { roles: publicRoles(rows, ctx), filters: parseRoleFilters(sp) }))

test('PLAT-576: /find-projects renders only approved roles', () => {
  const html = render()
  const ids = [...html.matchAll(/data-role="([^"]+)"/g)].map((m) => m[1])
  assert.deepEqual(ids, ['live-micro1', 'live-turing', 'live-ugc'])
  for (const hidden of ['Pending Role Title', 'Mercor Role Title', 'Archived Role Title']) assert.ok(!text(html).includes(hidden), hidden)
  assert.equal([...html.matchAll(/<h1[^>]*>/g)].length, 1)
  assert.match(text(render({}, [])), /No open projects right now/)
  assert.equal(ROLES_EMPTY, 'No open projects right now')
})

test('PLAT-669: the long disclosure shows once, at the top; the short one sits next to every Apply button', () => {
  const html = render()
  const t = text(html)
  assert.equal(t.split(ROLES_DISCLOSURE).length - 1, 1)
  const main = html.slice(html.indexOf('<main'))
  assert.ok(main.indexOf(ROLES_DISCLOSURE.slice(0, 40)) < main.indexOf('data-role='), 'disclosure is above the list')
  assert.equal(text(render({}, [])).split(ROLES_DISCLOSURE).length - 1, 1, 'once on the empty page too')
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

test('PLAT-576: /find-projects copy holds the rules (first person singular, no bonus, no promises, no dashes, no internal names)', () => {
  const t = text(render())
  assert.deepEqual(referralCopyRules(t), [])
  // Money shows only as the official listed pay.
  const withoutPay = t.replace(/USD 40 to 60 per hour/g, '')
  assert.deepEqual(roleCopyProblems(withoutPay), [])
  assert.doesNotMatch(t, /get hired|guarantee|top earner|\bwe\b|\bour\b|\bus\b|RCG|HSKRG|Business Rocket/i)
  assert.match(t, /Pay \(as listed\): USD 40 to 60 per hour/)
  assert.ok(!/<img\b/.test(render().replace(/<img[^>]*alt="RG crest"[^>]*>/g, '')), 'no company logos')
})

test('PLAT-669: filters narrow the list; nav links /find-projects; metadata has the title, description, canonical and OG', async () => {
  assert.deepEqual([...render({ platform: 'turing' }).matchAll(/data-role="([^"]+)"/g)].map((m) => m[1]), ['live-turing'])
  assert.deepEqual([...render({ type: 'ugc' }).matchAll(/data-role="([^"]+)"/g)].map((m) => m[1]), ['live-ugc'])
  assert.match(text(render({ platform: 'outlier' })), /No projects match those filters\./)
  assert.ok(NAV_LINKS.some((l) => l.href === '/find-projects' && l.label === 'Find projects'))
  assert.ok(!NAV_LINKS.some((l) => l.href === '/roles'))
  const { generateMetadata } = await import('./find-projects/page')
  const md = await generateMetadata()
  assert.deepEqual(md.title, { absolute: 'Find AI and UGC Projects · Rob Gregory' })
  assert.equal(
    md.description,
    "AI data-training and UGC creator project roles I've reviewed. Projects run for weeks or months and are not long-term jobs. Some links are referral links.",
  )
  assert.equal(md.alternates?.canonical, `${SITE_ORIGIN}/find-projects`)
  const og = md.openGraph as { url?: string; title?: string; description?: string }
  assert.equal(og.url, `${SITE_ORIGIN}/find-projects`)
  assert.equal(og.title, 'Find AI and UGC Projects · Rob Gregory')
  assert.equal(og.description, md.description)
  assert.equal(md.robots, undefined, 'indexable: it is a nav page and in the sitemap')
  const h = render({}, [])
  assert.deepEqual([...h.matchAll(/<h1[^>]*>([^<]*)<\/h1>/g)].map((m) => m[1]), ['Find projects'])
  assert.equal(ROLES_PAGE.path, '/find-projects')
})

test('PLAT-669: the "project roles, not long-term jobs" notice stays, from the shared component', () => {
  for (const h of [render(), render({}, [])]) {
    assert.equal(text(h).split(PROJECT_EXPECTATIONS).length - 1, 1)
    assert.match(h, /data-notice="project-roles"/)
  }
})

test('PLAT-675: the Platform filter lists only platforms with live approved roles; no form when nothing is live', () => {
  const html = render()
  const platformSelect = html.match(/<select[^>]*name="platform"[^>]*>([\s\S]*?)<\/select>/)![1]
  const values = [...platformSelect.matchAll(/<option value="([^"]*)"/g)].map((m) => m[1])
  assert.deepEqual(values, ['', 'micro1', 'turing', 'sideshift'])
  for (const never of ['alignerr', 'outlier', 'mercor', 'contentrewards', 'joinbrands', 'launchpoint']) assert.ok(!values.includes(never), never)
  // Pending, needs-link and archived roles never feed the filter.
  assert.deepEqual(filterOptions(publicRoles(ROWS, ctx)).platforms, ['micro1', 'turing', 'sideshift'])
  assert.deepEqual(filterOptions([]).platforms, [])
  const empty = render({}, [])
  assert.doesNotMatch(empty, /<form class="role-filters"/)
  assert.doesNotMatch(empty, /Alignerr|Turing|Outlier|Content Rewards|Join Brands|Keyword/)
})

test('PLAT-677: a roles sync or Staff save revalidates /find-projects (never /roles)', () => {
  assert.deepEqual([...PUBLIC_ROLE_PATHS], ['/find-projects', '/sitemap.xml', '/llms.txt', '/llms-full.txt'])
  const seen: string[] = []
  assert.deepEqual(revalidatePublicRoles((p) => void seen.push(p)), [...PUBLIC_ROLE_PATHS])
  assert.ok(seen.includes('/find-projects'))
  assert.ok(!seen.some((p) => p === '/roles' || p.startsWith('/roles/')))
  // A revalidate failure never fails the Staff action.
  assert.deepEqual(
    revalidatePublicRoles(() => {
      throw new Error('no request scope')
    }),
    [],
  )
  const api = readFileSync(new URL('../lib/staff/roles-api.ts', import.meta.url), 'utf8')
  assert.match(api, /runRoleSync\(\{ q, fetch: f, actor \}\)\n\s*revalidatePublicRoles\(revalidate\)/, 'sync revalidates')
  assert.match(api, /if \(out\.ok\) revalidatePublicRoles\(\)/, 'save, approve and archive revalidate')
  const desk = readFileSync(new URL('../components/staff/roles/roles-desk.tsx', import.meta.url), 'utf8')
  assert.match(desk, /href="\/find-projects"/)
  assert.doesNotMatch(desk, /href="\/roles"|View \/roles/)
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
