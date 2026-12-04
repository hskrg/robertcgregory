/**
 * PLAT-576: roles sources, links, copy rules, sync diff and the approval gate. No network and no
 * database: fetch and the query function are fakes, and every fetch is recorded.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { referralCopyRules, type RobJobLink } from '@hskrg/rcg'
import type { ReferralRole } from './catalog'
import { role } from './test-fixtures'
import { ROLES_CTA_DISCLOSURE, ROLES_DISCLOSURE, ROLES_EMPTY, ROLES_EXPECTATIONS, ROLES_INTRO, ROLES_PAGE, roleCopyProblems, stripReferralLines, UGC_VIEWS_NOTE } from './copy'
import { defaultLinkFor, linkOptions, resolveRoleLink } from './links'
import { filterRoles, parseRoleFilters, publicRoles } from './public'
import { allowedSource, fetchAllowed, jobIdFromUrl, parseJobPosting, parseSitemap, SourceRefused, SYNC_SOURCES } from './sources'
import { guessDomain, planSync, syncPlatform } from './sync'
import { approveProblems, cleanQuickAdd, cleanRoleEdit, copiesSource } from './validate'

const jobLink = (over: Partial<RobJobLink> = {}): RobJobLink => ({
  id: 'rjl_1',
  program: 'alignerr',
  jobTitle: 'Physics expert',
  url: 'https://app.alignerr.com/signin?referral-code=X&program=1&referralJobId=2',
  note: '',
  active: true,
  createdBy: 'rob',
  createdAt: '',
  ...over,
})

// Sources: only the card's public sitemaps and the job pages they list.

test('PLAT-576: only the Mercor and micro1 public sitemaps and their job pages are allowed sources', () => {
  assert.deepEqual(allowedSource('https://work.mercor.com/sitemap.xml'), { ok: true, platform: 'mercor', kind: 'sitemap', externalId: null })
  assert.deepEqual(allowedSource('https://jobs.micro1.ai/sitemap.xml'), { ok: true, platform: 'micro1', kind: 'sitemap', externalId: null })
  assert.deepEqual(allowedSource('https://jobs.micro1.ai/post/abc123'), { ok: true, platform: 'micro1', kind: 'job_page', externalId: 'abc123' })
  assert.equal(jobIdFromUrl('mercor', 'https://work.mercor.com/jobs/list_AAAB1'), 'list_AAAB1')
  assert.equal(jobIdFromUrl('mercor', 'https://jobs.micro1.ai/post/abc'), null, 'a micro1 URL is never a Mercor job')
})

test('PLAT-576: unknown and forbidden sources are refused', () => {
  const refused = [
    'https://refer.micro1.ai/referral/jobs',
    'https://app.alignerr.com/signin',
    'https://app.outlier.ai/jobs',
    'https://scale.com/careers',
    'https://contentrewards.com/c/discover',
    'https://app.sideshift.app/campaigns',
    'https://www.turing.com/jobs',
    'https://evil.example/post/1',
    'http://jobs.micro1.ai/sitemap.xml',
    'https://jobs.micro1.ai/post/abc?referralCode=x',
    'https://jobs.micro1.ai/api/jobs',
    'https://work.mercor.com/api/listings',
    'https://work.mercor.com/_next/data/x.json',
    'https://work.mercor.com/login',
    'https://user:pw@jobs.micro1.ai/sitemap.xml',
    'https://jobs.micro1.ai/',
    'not a url',
  ]
  for (const u of refused) assert.equal(allowedSource(u).ok, false, u)
})

test('PLAT-576: fetchAllowed refuses an unknown source before any request, and never sends cookies or follows redirects', async () => {
  const calls: { url: string; init?: RequestInit }[] = []
  const f = async (url: string, init?: RequestInit) => {
    calls.push({ url, init })
    return new Response('<urlset></urlset>', { status: 200 })
  }
  await assert.rejects(fetchAllowed(f, 'https://refer.micro1.ai/referral/jobs'), SourceRefused)
  await assert.rejects(fetchAllowed(f, 'https://example.com/sitemap.xml'), SourceRefused)
  assert.equal(calls.length, 0)
  await fetchAllowed(f, SYNC_SOURCES.micro1.sitemap)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].init?.method, 'GET')
  assert.equal(calls[0].init?.redirect, 'manual')
  assert.equal(calls[0].init?.credentials, 'omit')
  assert.ok(!('cookie' in ((calls[0].init?.headers as Record<string, string>) || {})))
})

test('PLAT-576: sitemap and JobPosting parsing read only <loc> values and ld+json JobPosting', () => {
  const sm = parseSitemap('<urlset><url><loc>https://jobs.micro1.ai/post/a1</loc></url><url><loc> https://jobs.micro1.ai/post/b2?x=1&amp;y=2 </loc></url></urlset>')
  assert.deepEqual({ kind: sm.kind, locs: sm.locs }, { kind: 'urlset', locs: ['https://jobs.micro1.ai/post/a1', 'https://jobs.micro1.ai/post/b2?x=1&y=2'] })
  assert.equal(parseSitemap('<sitemapindex><sitemap><loc>https://work.mercor.com/sitemap-jobs.xml</loc></sitemap></sitemapindex>').kind, 'index')
  const html = `<html><body><h1>Visible text is ignored</h1>
    <script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [{ '@type': 'Organization' }, {
        '@type': 'JobPosting',
        title: 'Physics Expert — AI Training',
        description: '<p>Review physics answers.</p><p>Refer a friend and earn a $500 referral bonus!</p>',
        baseSalary: { '@type': 'MonetaryAmount', currency: 'USD', value: { minValue: 40, maxValue: 60, unitText: 'HOUR' } },
      }],
    })}</script></body></html>`
  const jp = parseJobPosting(html)
  assert.ok(jp)
  assert.equal(jp.title, 'Physics Expert - AI Training')
  assert.equal(jp.pay, 'USD 40 to 60 per hour')
  assert.equal(jp.oneTimePayment, false)
  assert.doesNotMatch(stripReferralLines(jp.description), /bonus|\$500/)
  assert.equal(parseJobPosting('<h1>No markup</h1>'), null)
  const oneTime = parseJobPosting(`<script type="application/ld+json">${JSON.stringify({ '@type': 'JobPosting', title: 'Survey', description: 'A one-time payment of 50.' })}</script>`)
  assert.equal(oneTime?.oneTimePayment, true)
})

// Links: only the /go map, saved per-job links, or the saved micro1 role asset.

test('PLAT-576: links come only from the /go map, saved per-job links or the micro1 role asset, never guessed', () => {
  const ctx = { jobLinks: [jobLink(), jobLink({ id: 'rjl_old', active: false }), jobLink({ id: 'rjl_turing', program: 'turing', url: 'https://work.turing.com/r/abc' })] }
  assert.deepEqual(resolveRoleLink({ platform: 'micro1', linkKind: 'go', linkRef: 'micro1' }, ctx), { href: '/go/micro1', external: false, kind: 'go' })
  assert.deepEqual(resolveRoleLink({ platform: 'sideshift', linkKind: 'go', linkRef: 'sideshift' }, ctx), { href: '/go/sideshift', external: false, kind: 'go' })
  // A /go slug for another platform, or one not in the map, is refused.
  assert.equal(resolveRoleLink({ platform: 'mercor', linkKind: 'go', linkRef: 'micro1' }, ctx), null)
  assert.equal(resolveRoleLink({ platform: 'mercor', linkKind: 'go', linkRef: 'mercor' }, ctx), null)
  // Saved per-job links: active, same program, on the platform's own host.
  assert.equal(resolveRoleLink({ platform: 'alignerr', linkKind: 'job_link', linkRef: 'rjl_1' }, ctx)?.href, jobLink().url)
  assert.equal(resolveRoleLink({ platform: 'alignerr', linkKind: 'job_link', linkRef: 'rjl_old' }, ctx), null)
  assert.equal(resolveRoleLink({ platform: 'alignerr', linkKind: 'job_link', linkRef: 'rjl_turing' }, ctx), null)
  assert.equal(resolveRoleLink({ platform: 'turing', linkKind: 'job_link', linkRef: 'rjl_turing' }, ctx)?.href, 'https://work.turing.com/r/abc')
  assert.equal(resolveRoleLink({ platform: 'turing', linkKind: 'job_link', linkRef: 'rjl_missing' }, ctx), null)
  assert.equal(
    resolveRoleLink({ platform: 'alignerr', linkKind: 'job_link', linkRef: 'rjl_x' }, { jobLinks: [jobLink({ id: 'rjl_x', url: 'https://evil.example/alignerr' })] }),
    null,
  )
  // micro1 role asset: jobs.micro1.ai/post/<sitemap id> with the saved code, nowhere else.
  const m = resolveRoleLink({ platform: 'micro1', linkKind: 'micro1_role', linkRef: 'abc123' }, ctx)
  assert.ok(m)
  const u = new URL(m.href)
  assert.equal(u.hostname, 'jobs.micro1.ai')
  assert.equal(u.pathname, '/post/abc123')
  assert.ok(u.searchParams.get('referralCode'))
  assert.equal(resolveRoleLink({ platform: 'micro1', linkKind: 'micro1_role', linkRef: '../x' }, ctx), null)
  assert.equal(resolveRoleLink({ platform: 'mercor', linkKind: 'micro1_role', linkRef: 'abc' }, ctx), null)
  // Anything typed in is not a link source.
  assert.equal(resolveRoleLink({ platform: 'mercor', linkKind: 'url' as never, linkRef: 'https://t.mercor.com/x' }, ctx), null)
  assert.equal(resolveRoleLink({ platform: 'outlier', linkKind: '', linkRef: '' }, ctx), null)
  // Defaults: micro1 gets its role link, Mercor and Outlier wait for a saved link.
  assert.deepEqual(defaultLinkFor('micro1', 'abc'), { linkKind: 'micro1_role', linkRef: 'abc' })
  assert.deepEqual(defaultLinkFor('mercor', 'x1'), { linkKind: '', linkRef: '' })
  assert.deepEqual(defaultLinkFor('outlier', null), { linkKind: '', linkRef: '' })
  assert.deepEqual(linkOptions({ platform: 'mercor', externalId: 'x' }, ctx), [])
  assert.deepEqual(linkOptions({ platform: 'alignerr', externalId: null }, ctx).map((o) => o.linkRef), ['rjl_1'])
})

// Copy rules.

test('PLAT-576: page copy passes the copy rules (first person singular, disclosure, no bonus, no promises, no dashes)', () => {
  for (const t of [ROLES_DISCLOSURE, ROLES_CTA_DISCLOSURE, ROLES_INTRO, ROLES_EXPECTATIONS, ROLES_EMPTY, UGC_VIEWS_NOTE, ROLES_PAGE.title, ROLES_PAGE.h1, ROLES_PAGE.description]) {
    assert.deepEqual(roleCopyProblems(t), [], t)
    assert.deepEqual(referralCopyRules(t), [], t)
  }
  assert.match(ROLES_DISCLOSURE, /^Disclosure: I am an independent referral partner\./)
  assert.match(ROLES_DISCLOSURE, /I am not hiring/)
  assert.ok(ROLES_PAGE.description.length >= 80 && ROLES_PAGE.description.length <= 160)
})

test('PLAT-576: roleCopyProblems catches each broken rule', () => {
  const cases: [string, RegExp][] = [
    ['We review every role.', /first person singular/],
    ['Our pick this week.', /first person singular/],
    ['Join us today.', /first person singular/],
    ['Great role — apply now.', /dashes/],
    ['Range 10–20 hours.', /dashes/],
    ['I get a $500 referral bonus.', /bonus/],
    ['Get hired in a week.', /promises|job promises/i],
    ['Guaranteed work for months.', /promises/],
    ['I am hiring for this.', /promises/],
    ['Picked by HSKRG.', /Rob Gregory only/],
    ['Pays $40 an hour.', /official pay field/],
  ]
  for (const [t, re] of cases) assert.ok(roleCopyProblems(t).some((p) => re.test(p)), `${t}: ${roleCopyProblems(t).join(' | ')}`)
  assert.deepEqual(roleCopyProblems('USD 40 to 60 per hour', { allowMoney: true }), [])
  assert.deepEqual(roleCopyProblems('$40 per hour', { allowMoney: true }), [])
  assert.ok(roleCopyProblems('$40 per hour plus a $100 bonus', { allowMoney: true }).length)
  assert.deepEqual(roleCopyProblems('I like this role. It suits careful reviewers who use their field every day.'), [])
})

// Sync diff.

test('PLAT-576: planSync adds new ids, archives ids that left the sitemap, and reopens returning ones', () => {
  const rows = [
    role({ id: 'a', externalId: 'keep', status: 'approved' }),
    role({ id: 'b', externalId: 'gone', status: 'pending_approval' }),
    role({ id: 'c', externalId: 'back', status: 'archived', archivedReason: 'left_sitemap' }),
    role({ id: 'd', externalId: 'nope', status: 'archived', archivedReason: 'rob' }),
    role({ id: 'e', externalId: 'onetime', status: 'archived', archivedReason: 'one_time' }),
  ]
  const jobs = new Map(['keep', 'back', 'nope', 'onetime', 'fresh'].map((id) => [id, `https://jobs.micro1.ai/post/${id}`]))
  const p = planSync(rows, jobs)
  assert.deepEqual(p.newIds, ['fresh'])
  assert.deepEqual(p.archive.map((r) => r.id), ['b'])
  assert.deepEqual(p.reopen.map((r) => r.id), ['c'], 'Rob-archived and one-time rows never come back')
  assert.deepEqual(p.freshness.map((r) => r.id), ['a'], 'only approved roles get a freshness read')
  assert.equal(p.archiveSkipped, '')
})

test('PLAT-576: an empty or collapsed sitemap archives nothing', () => {
  const rows = Array.from({ length: 12 }, (_, i) => role({ id: `r${i}`, externalId: `j${i}`, status: 'pending_approval' }))
  const empty = planSync(rows, new Map())
  assert.equal(empty.archive.length, 0)
  assert.match(empty.archiveSkipped, /no jobs/)
  const shrunk = planSync(rows, new Map([['j0', 'u'], ['j1', 'u']]))
  assert.equal(shrunk.archive.length, 0)
  assert.match(shrunk.archiveSkipped, /dropped 10 of 12/)
  assert.equal(planSync(rows, new Map(rows.slice(0, 8).map((r) => [r.externalId as string, 'u']))).archive.length, 4)
})

/** A fake query function: selects return `rows`, writes are recorded. */
function fakeDb(rows: ReferralRole[] = []) {
  const writes: { sql: string; params: unknown[] }[] = []
  const q = async (sql: string, params: unknown[] = []) => {
    if (/^\s*select/i.test(sql)) {
      return {
        rows: rows.map((r) => ({
          id: r.id, type: r.type, platform: r.platform, external_id: r.externalId, title: r.title, domain: r.domain, status: r.status,
          archived_reason: r.archivedReason, link_kind: r.linkKind, link_ref: r.linkRef, summary: r.summary, source_description: r.sourceDescription,
          highlights: r.highlights.join('\n'),
        })),
      }
    }
    writes.push({ sql, params })
    if (/^\s*insert/i.test(sql)) {
      const cols = sql.match(/\(([^)]*)\) values/)![1].split(',').map((s) => s.trim())
      return { rows: [Object.fromEntries(cols.map((c, i) => [c, params[i]]))] }
    }
    return { rows: [] }
  }
  return { q, writes }
}

test('PLAT-576: the sync reads only allowed URLs even when a sitemap lists others, and queues new roles unapproved', async () => {
  const fetched: string[] = []
  const posting = (title: string, extra: object = {}) =>
    `<script type="application/ld+json">${JSON.stringify({ '@type': 'JobPosting', title, description: 'Review answers in your field.', ...extra })}</script>`
  const pages: Record<string, string> = {
    'https://jobs.micro1.ai/sitemap.xml': `<urlset>
      <url><loc>https://jobs.micro1.ai/post/new1</loc></url>
      <url><loc>https://jobs.micro1.ai/post/once</loc></url>
      <url><loc>https://refer.micro1.ai/referral/jobs</loc></url>
      <url><loc>https://evil.example/post/x</loc></url>
      <url><loc>https://jobs.micro1.ai/api/jobs/1</loc></url>
      <url><loc>https://jobs.micro1.ai/about</loc></url>
    </urlset>`,
    'https://jobs.micro1.ai/post/new1': posting('Data Scientist'),
    'https://jobs.micro1.ai/post/once': posting('Quick survey', { employmentType: 'ONE_TIME' }),
  }
  const f = async (url: string) => {
    fetched.push(url)
    return pages[url] ? new Response(pages[url], { status: 200 }) : new Response('', { status: 404 })
  }
  const db = fakeDb([role({ id: 'old', externalId: 'old1', status: 'pending_approval' })])
  const rep = await syncPlatform({ q: db.q, fetch: f, sleep: async () => {}, robotsCache: new Map() }, 'micro1')
  for (const u of fetched) assert.ok(allowedSource(u).ok, `fetched a URL outside the allowlist: ${u}`)
  assert.deepEqual(fetched, ['https://jobs.micro1.ai/robots.txt', 'https://jobs.micro1.ai/sitemap.xml', 'https://jobs.micro1.ai/post/new1', 'https://jobs.micro1.ai/post/once'])
  assert.equal(rep.sitemapJobs, 2)
  assert.equal(rep.added, 1)
  assert.equal(rep.oneTime, 1)
  assert.equal(rep.archived, 1)
  const inserts = db.writes.filter((w) => /^\s*insert/i.test(w.sql))
  assert.equal(inserts.length, 2)
  for (const w of inserts) {
    const cols = w.sql.match(/\(([^)]*)\) values/)![1].split(',').map((s) => s.trim())
    const row = Object.fromEntries(cols.map((c, i) => [c, w.params[i]]))
    assert.notEqual(row.status, 'approved', 'the sync never approves')
    assert.ok(!('referral_url' in row))
    if (row.external_id === 'once') assert.deepEqual([row.status, row.archived_reason], ['archived', 'one_time'])
    else assert.deepEqual([row.status, row.link_kind, row.link_ref, row.domain], ['pending_approval', 'micro1_role', 'new1', 'Data Science'])
  }
  assert.ok(db.writes.some((w) => /update staff_referral_roles set status/.test(w.sql) && w.params.includes('left_sitemap')))
})

test('PLAT-576: a failed sitemap read changes nothing', async () => {
  const db = fakeDb([role({ id: 'x', externalId: 'x1', status: 'approved' })])
  const rep = await syncPlatform({ q: db.q, fetch: async () => new Response('', { status: 503 }), sleep: async () => {}, robotsCache: new Map() }, 'mercor')
  assert.match(rep.error, /503/)
  assert.equal(db.writes.length, 0)
})

test('PLAT-576: guessDomain gives a first field guess, Generalist otherwise', () => {
  assert.equal(guessDomain('Senior Python Developer'), 'Software Engineering')
  assert.equal(guessDomain('Corporate Lawyer'), 'Law')
  assert.equal(guessDomain('Something else'), 'Generalist')
})

// The approval gate and the public list.

test('PLAT-576: Approve needs a saved link, an own-words summary and clean copy', () => {
  const ctx = { jobLinks: [] }
  assert.deepEqual(approveProblems(role(), ctx), [])
  assert.ok(approveProblems(role({ platform: 'mercor', linkKind: '', linkRef: '' }), ctx).some((p) => /saved link/.test(p)))
  assert.ok(approveProblems(role({ summary: '' }), ctx).some((p) => /own words/.test(p)))
  assert.ok(approveProblems(role({ summary: 'We love this. Get hired fast.' }), ctx).length >= 2)
  assert.ok(approveProblems(role({ candidatePay: 'USD 40 per hour', paySourceUrl: '' }), ctx).some((p) => /source/.test(p)))
  assert.deepEqual(approveProblems(role({ candidatePay: 'USD 40 per hour', paySourceUrl: 'https://jobs.micro1.ai/post/abc123' }), ctx), [])
  const listing = 'You will review complex Python code written by AI systems and score each answer for accuracy and style across many tasks.'
  assert.ok(copiesSource(listing, listing))
  assert.ok(approveProblems(role({ summary: listing, sourceDescription: listing }), ctx).some((p) => /word for word/.test(p)))
  assert.ok(approveProblems(role({ socialDraft: 'Earn a $300 bonus when you join' }), ctx).some((p) => /Social draft/.test(p)))
})

test('PLAT-576: Staff edits are cleaned; quick add refuses the sitemap platforms and bad links', () => {
  assert.deepEqual(cleanRoleEdit({ domain: 'Astrology' }), { ok: false, error: 'Pick a field from the list.' })
  assert.equal(cleanRoleEdit({ linkKind: 'url', linkRef: 'https://x' }).ok, false)
  assert.equal(cleanRoleEdit({ paySourceUrl: 'http://x' }).ok, false)
  assert.equal(cleanRoleEdit({ highlights: 'a\nb\nc\nd\ne\nf' }).ok, false)
  assert.equal(cleanRoleEdit({ title: 'A — B' }).ok, false)
  const ok = cleanRoleEdit({ highlights: '- one\n\n* two', sourceDescription: 'Good.\nEarn a referral bonus of 500 for each friend.' })
  assert.ok(ok.ok)
  assert.deepEqual(ok.ok && ok.edit.highlights, ['one', 'two'])
  assert.equal(ok.ok && ok.edit.sourceDescription, 'Good.')
  assert.equal(cleanQuickAdd({ platform: 'micro1', title: 'Role' }).ok, false)
  assert.equal(cleanQuickAdd({ platform: 'turing', title: 'Role', sourceUrl: 'http://x' }).ok, false)
  assert.equal(cleanQuickAdd({ platform: 'nope', title: 'Role' }).ok, false)
  const qa = cleanQuickAdd({ platform: 'turing', title: 'Backend Engineer', sourceUrl: 'https://www.turing.com/jobs/1', domain: 'Software Engineering' })
  assert.ok(qa.ok)
})

test('PLAT-576: the public list holds only approved roles with a summary and a working saved link', () => {
  const ctx = { jobLinks: [jobLink()] }
  const rows = [
    role({ id: 'live' }),
    role({ id: 'pending', status: 'pending_approval' }),
    role({ id: 'needs', status: 'needs_link', linkKind: '', linkRef: '' }),
    role({ id: 'archived', status: 'archived' }),
    role({ id: 'mercor', platform: 'mercor', linkKind: 'go', linkRef: 'micro1' }),
    role({ id: 'nosummary', summary: ' ' }),
    role({ id: 'retired', platform: 'alignerr', linkKind: 'job_link', linkRef: 'rjl_gone' }),
    role({ id: 'alignerr', platform: 'alignerr', linkKind: 'job_link', linkRef: 'rjl_1', domain: 'Science', title: 'Physics expert' }),
    role({ id: 'paynosource', candidatePay: 'USD 50 per hour', paySourceUrl: '' }),
  ]
  const pub = publicRoles(rows, ctx)
  assert.deepEqual(pub.map((r) => r.id), ['live', 'alignerr', 'paynosource'])
  assert.equal(pub[2].candidatePay, '', 'pay without a source never shows')
  for (const r of pub) {
    assert.ok(!('sourceDescription' in r) && !('socialDraft' in r) && !('linkRef' in r), 'Staff-only fields stay on the server')
  }
  assert.deepEqual(filterRoles(pub, parseRoleFilters({ platform: 'alignerr' })).map((r) => r.id), ['alignerr'])
  assert.deepEqual(filterRoles(pub, parseRoleFilters({ domain: 'Science' })).map((r) => r.id), ['alignerr'])
  assert.deepEqual(filterRoles(pub, parseRoleFilters({ q: 'physics' })).map((r) => r.id), ['alignerr'])
  assert.equal(filterRoles(pub, parseRoleFilters({ platform: 'scale', domain: 'x', type: 'y' })).length, 3, 'unknown filter values are ignored')
})

test('PLAT-875: micro1 job pages carry the JobPosting in the streamed page payload, not a script tag', () => {
  const posting = {
    '@context': 'https://schema.org/',
    '@type': 'JobPosting',
    title: 'Protective Coatings Inspector',
    description: '<p>Role Type: Contractor</p><p>You\u2019ll apply your expertise to a customer\u2019s project. Braces { } and "quotes" stay inside the text.</p>',
    employmentType: 'CONTRACTOR',
    baseSalary: { '@type': 'MonetaryAmount', currency: 'USD', value: { '@type': 'QuantitativeValue', minValue: 40, maxValue: 60, unitText: 'HOUR' } },
    validThrough: '2027-02-01T20:46:08.000Z',
  }
  // The shape Next.js streams: a tag descriptor that points at a text chunk, then the chunk (byte length prefix), then more chunks.
  const chunks = [
    '9:[["$","$L2",null,{"id":"jobPosting-jsonld","type":"application/ld+json","children":"$14"}],false]\n',
    `14:T1777,${JSON.stringify(posting)}`,
    '9:[["$","div",null,{"children":"After the posting"}]]\n',
  ]
  const html = `<html><head><title>Protective Coatings Inspector | Apply on Job</title></head><body>${chunks.map((c) => `<script>self.__next_f.push([1,${JSON.stringify(c)}])</script>`).join('')}</body></html>`
  assert.doesNotMatch(html, /<script[^>]*application\/ld\+json/)
  const jp = parseJobPosting(html)
  assert.ok(jp)
  assert.equal(jp.title, 'Protective Coatings Inspector')
  assert.equal(jp.pay, 'USD 40 to 60 per hour')
  assert.equal(jp.oneTimePayment, false)
  assert.match(jp.description, /Braces \{ \} and "quotes" stay inside the text\./)
  // A payload with no JobPosting, a broken chunk, or other schema.org objects only: nothing.
  assert.equal(parseJobPosting('<script>self.__next_f.push([1,"9:[[\\"$\\",\\"div\\"]]"])</script>'), null)
  assert.equal(parseJobPosting('<script>self.__next_f.push([1,"14:T10,{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"Organization\\",\\"name\\":\\"x\\"}"])</script>'), null)
  assert.equal(parseJobPosting('<script>self.__next_f.push([1,"14:T10,{\\"@context\\":\\"https://schema.org/\\",\\"@type\\":\\"JobPosting\\",\\"title\\":\\"Cut off"])</script>'), null)
})

test('PLAT-875: the roles sync is scheduled (it never was, so the roles table stayed empty)', async () => {
  const { readFileSync } = await import('node:fs')
  const { fileURLToPath } = await import('node:url')
  const cfg = JSON.parse(readFileSync(fileURLToPath(new URL('../../vercel.json', import.meta.url)), 'utf8')) as { crons: { path: string; schedule: string }[] }
  const cron = cfg.crons.find((c) => c.path === '/api/cron/sync-roles')
  assert.ok(cron, 'vercel.json has no cron for /api/cron/sync-roles')
  assert.equal(cron.schedule.trim().split(/\s+/).length, 5)
})
