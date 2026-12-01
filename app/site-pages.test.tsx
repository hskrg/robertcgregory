import assert from 'node:assert/strict'
import test from 'node:test'
import '../test/react-global'
import { createElement, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { Metadata } from 'next'
import { readFileSync } from 'node:fs'
import { referralCopyRules, ROB_REFERRALS_DISCLOSURE, ROB_REFERRALS_UGC_DISCLOSURE, ROB_REFERRALS_UGC_DISCLOSURE_SHORT } from '@hskrg/rcg'
import { AboutView } from '@/components/site/views/about-view'
import { AiJobsView } from '@/components/site/views/ai-jobs-view'
import { BlogIndexView } from '@/components/site/views/blog-index-view'
import { HomeView } from '@/components/site/views/home-view'
import { StackView } from '@/components/site/views/stack-view'
import { UgcView } from '@/components/site/views/ugc-view'
import { GO_LINKS, type GoSlug } from '@/lib/site/go-links'
import { HUB_PAGES, postPillar, SITE_ORIGIN } from '@/lib/site/pages'
import type { RcgBlogPost } from '@/lib/staff/data/blog'

// PLAT-553: no DB in these tests, so the blog reads come back empty (as on a fresh deploy).
delete process.env.RCG_DATABASE_URL
delete process.env.DATABASE_URL

const html = (el: ReactElement) => renderToStaticMarkup(el)
const text = (markup: string) =>
  markup.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#x27;|&apos;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ')

const h1s = (markup: string) => [...markup.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => text(m[1]).trim())

const post = (over: Partial<RcgBlogPost>): RcgBlogPost =>
  ({
    id: over.slug || 'p',
    slug: 'p',
    title: 'Post',
    date: '2026-12-01',
    category: '',
    excerpt: 'Excerpt.',
    minutes: 5,
    bodyMarkdown: '',
    active: true,
    syndication: [],
    publishedAt: '2026-12-01T14:30:00Z',
    live: true,
    ...over,
  }) as RcgBlogPost

const PAGES: { name: string; h1: string; el: ReactElement }[] = [
  { name: 'home', h1: 'Rob Gregory', el: createElement(HomeView, { latest: [] }) },
  { name: 'stack', h1: HUB_PAGES.stack.h1, el: createElement(StackView, { category: null }) },
  { name: 'stack ai', h1: HUB_PAGES.stack.h1, el: createElement(StackView, { category: 'ai-jobs' }) },
  { name: 'stack ugc', h1: HUB_PAGES.stack.h1, el: createElement(StackView, { category: 'ugc' }) },
  { name: 'ai-jobs', h1: HUB_PAGES.aiJobs.h1, el: createElement(AiJobsView, { posts: [] }) },
  { name: 'ugc', h1: HUB_PAGES.ugc.h1, el: createElement(UgcView, { posts: [] }) },
  { name: 'about', h1: HUB_PAGES.about.h1, el: createElement(AboutView) },
  { name: 'blog', h1: 'Blog', el: createElement(BlogIndexView, { posts: [], pillar: null }) },
]

test('PLAT-553: each page renders exactly one H1 with its title', () => {
  for (const p of PAGES) assert.deepEqual(h1s(html(p.el)), [p.h1], p.name)
})

test('PLAT-553: each hub page has its own absolute canonical and description', async () => {
  const mods: [string, Promise<{ metadata?: Metadata }>][] = [
    ['/platforms', import('./platforms/page')],
    ['/ai-jobs', import('./ai-jobs/page')],
    ['/ugc', import('./ugc/page')],
    ['/about', import('./about/page')],
  ]
  for (const [path, mod] of mods) {
    const md = (await mod).metadata
    assert.ok(md, path)
    assert.equal(md.alternates?.canonical, `${SITE_ORIGIN}${path}`, path)
    assert.ok(typeof md.description === 'string' && md.description.length >= 80 && md.description.length <= 160, `${path} description length`)
    assert.ok(typeof md.title === 'string' && md.title.length <= 60, path)
  }
})

test('PLAT-553: an empty /blog stays noindex with its canonical (PLAT-551 behavior kept)', async () => {
  const { generateMetadata } = await import('./blog/page')
  const md = await generateMetadata()
  assert.equal(md.alternates?.canonical, `${SITE_ORIGIN}/blog`)
  assert.deepEqual(md.robots, { index: false, follow: true })
  assert.match(html(createElement(BlogIndexView, { posts: [], pillar: null })), /No posts yet\./)
})

test('PLAT-553: every page passes the referral copy rules (no dashes, bonus amounts, income or job promises)', () => {
  for (const p of PAGES) {
    const t = text(html(p.el))
    assert.deepEqual(referralCopyRules(t), [], p.name)
    assert.doesNotMatch(t, /get hired|guaranteed|top earner|\$\s?\d/i, p.name)
  }
})

test('PLAT-553: every /go link is rel="sponsored nofollow" with its disclosure; the footer discloses on every page', () => {
  for (const p of PAGES) {
    const markup = html(p.el)
    assert.match(text(markup), /Disclosure: some links on this site are referral links\./, p.name)
    const anchors = [...markup.matchAll(/<a\b[^>]*href="\/go\/([^"]*)"[^>]*>/g)]
    for (const a of anchors) {
      assert.match(a[0], /rel="sponsored nofollow"/, `${p.name} ${a[0]}`)
      const link = GO_LINKS[a[1] as GoSlug]
      assert.ok(link, `${p.name} unknown /go/${a[1]}`)
      assert.ok(text(markup).includes(link.disclosure), `${p.name} missing disclosure for ${a[1]}`)
    }
  }
  const ai = html(createElement(AiJobsView, { posts: [] }))
  assert.match(ai, /href="\/go\/micro1"/)
  assert.ok(text(ai).includes(ROB_REFERRALS_DISCLOSURE))
  assert.doesNotMatch(ai, /\/go\/mercor/)
  const ugc = html(createElement(UgcView, { posts: [] }))
  assert.match(ugc, /href="\/go\/sideshift"/)
  assert.match(ugc, /href="\/go\/launchpoint"/)
  assert.ok(text(ugc).includes(ROB_REFERRALS_UGC_DISCLOSURE_SHORT))
  // UGC pages never carry the micro1/Mercor partner line next to a UGC link, and vice versa.
  assert.ok(!text(ugc).includes(ROB_REFERRALS_DISCLOSURE))
  assert.ok(!text(ai).includes(ROB_REFERRALS_UGC_DISCLOSURE_SHORT))
})

test('PLAT-553: unconfirmed pay, payout, screening and badge stay hidden; drafts never render', () => {
  const stack = html(createElement(StackView, { category: null }))
  for (const hidden of ['Pay (as listed)', 'Payout', 'Screening', 'Billo', 'Insense', 'JoinBrands', 'DataAnnotation']) {
    assert.ok(!text(stack).includes(hidden), hidden)
  }
  assert.match(text(stack), /Mercor/)
  assert.match(text(stack), /Referral link coming soon/)
})

test('PLAT-553: /stack filter tabs show only that category', () => {
  const ai = text(html(createElement(StackView, { category: 'ai-jobs' })))
  assert.match(ai, /micro1/)
  assert.doesNotMatch(ai, /SideShift|Launchpoint/)
  const ugc = text(html(createElement(StackView, { category: 'ugc' })))
  assert.match(ugc, /SideShift/)
  assert.doesNotMatch(ugc, /micro1|Mercor/)
})

test('PLAT-553: blog posts sort into the AI and UGC pillars, and the hubs list them', () => {
  const ai = post({ slug: 'ai-1', title: 'How AI Training Interviews Work', pillar: 'AI data training' })
  const ugc = post({ slug: 'ugc-1', title: 'Reading a UGC Brief', category: 'UGC' })
  const other = post({ slug: 'misc', title: 'Notes From the Week' })
  assert.equal(postPillar(ai), 'ai-jobs')
  assert.equal(postPillar(ugc), 'ugc')
  assert.equal(postPillar(other), null)
  const blogAi = html(createElement(BlogIndexView, { posts: [ai, ugc, other], pillar: 'ai-jobs' }))
  assert.match(blogAi, /\/blog\/ai-1/)
  assert.doesNotMatch(blogAi, /\/blog\/ugc-1|\/blog\/misc/)
  assert.match(html(createElement(AiJobsView, { posts: [ai] })), /href="\/blog\/ai-1"/)
  assert.match(html(createElement(HomeView, { latest: [ai, ugc] })), /Latest guides/)
  assert.doesNotMatch(html(createElement(HomeView, { latest: [] })), /Latest guides/)
})

test('PLAT-553: the sitemap lists home and every hub page, never /go, and leaves out an empty /blog', async () => {
  const { default: sitemap } = await import('./sitemap')
  const urls = (await sitemap()).map((e) => e.url)
  assert.deepEqual(urls, [
    `${SITE_ORIGIN}/`,
    `${SITE_ORIGIN}/platforms`,
    `${SITE_ORIGIN}/ai-jobs`,
    `${SITE_ORIGIN}/ugc`,
    `${SITE_ORIGIN}/about`,
  ])
})

// PLAT-647: homepage hierarchy, platform rows, checklists, disclosures.
const PLATFORM_PAGES = PAGES.filter((p) => ['home', 'stack', 'stack ai', 'stack ugc', 'ai-jobs', 'ugc'].includes(p.name))
const count = (s: string, re: RegExp) => (s.match(re) || []).length

test('PLAT-647: the homepage says "Rob Gregory" once at the top: the header lockup is the H1, with no second heading under it', () => {
  const home = html(createElement(HomeView, { latest: [] }))
  assert.deepEqual(h1s(home), ['Rob Gregory'])
  assert.match(home, /<header class="site-header">[\s\S]*<h1 class="brand-name">Rob Gregory<\/h1>[\s\S]*<\/header>/)
  const main = home.slice(home.indexOf('<main'), home.indexOf('</main>'))
  assert.doesNotMatch(main, /<h[1-6][^>]*>\s*Rob Gregory\s*<\/h[1-6]>/)
  assert.doesNotMatch(main, /class="companies"/, 'no orphan company line')
  // All three hub actions are buttons; the third is the secondary style.
  for (const label of ['Explore AI data-training roles', 'Explore UGC creator work']) {
    assert.match(main, new RegExp(`class="button" href="[^"]+">${label}<`), label)
  }
  assert.match(main, /class="button button-secondary" href="\/platforms">See every platform I use</)
})

test('PLAT-647: every platform row has its own "Best for:" label, one row per platform (no duplicate table copy)', () => {
  for (const p of PLATFORM_PAGES) {
    const markup = html(p.el)
    const rows = count(markup, /<li class="platform-card">/g)
    assert.ok(rows > 0, p.name)
    assert.equal(count(markup, /<strong class="fit-label">Best for:<\/strong>/g), rows, p.name)
    assert.doesNotMatch(markup, /<table/, `${p.name} has no squeezed table`)
  }
})

test('PLAT-647: Mercor shows a clear "Referral link coming soon" badge, never the old dead-end text', () => {
  for (const p of PLATFORM_PAGES) {
    const markup = html(p.el)
    if (!/Mercor/.test(text(markup))) continue
    assert.match(markup, /<span class="status-badge">Referral link coming soon<\/span>/, p.name)
    assert.doesNotMatch(text(markup), /Link coming soon\./, p.name)
  }
  assert.match(html(createElement(AiJobsView, { posts: [] })), /status-badge/)
  assert.match(html(createElement(HomeView, { latest: [] })), /status-badge/)
})

test('PLAT-647: each checklist step opens with a bold takeaway, and a compare button follows the checklist', () => {
  const ai = html(createElement(AiJobsView, { posts: [] }))
  const leads = [...ai.matchAll(/<li><strong class="checklist-lead">([^<]+):<\/strong>/g)].map((m) => m[1])
  assert.equal(leads.length, 7)
  for (const want of ['Read the whole listing first', 'Set up your space', 'Never pay to apply']) assert.ok(leads.includes(want), want)
  assert.match(ai, /<\/ol><p class="next-step"><a class="button button-secondary" href="\/platforms\?category=ai-jobs">Compare the AI training platforms<\/a>/)
  const ugc = html(createElement(UgcView, { posts: [] }))
  assert.equal(count(ugc, /<li><strong class="checklist-lead">/g), 7)
  assert.match(ugc, /<a class="button button-secondary" href="\/platforms\?category=ugc">Compare the UGC creator apps<\/a>/)
})

test('PLAT-647: changed copy is first person singular (no we, our or us) with no em dashes', () => {
  for (const p of PAGES) {
    const t = text(html(p.el))
    assert.doesNotMatch(t, /\b(we|our|ours|us)\b/i, p.name)
    assert.doesNotMatch(t, /\u2014/, p.name)
  }
})

test('PLAT-647: each referral row carries one short disclosure line; the footer keeps the summary and the Full disclosure link', () => {
  for (const p of PAGES) {
    const markup = html(p.el)
    assert.match(markup, /<footer class="site-footer"><p class="footer-disclosure">Disclosure: some links on this site are referral links\.[^<]*I do not work for these platforms and cannot influence who they accept\. <a href="\/about#disclosure">Full disclosure<\/a>/, p.name)
    const goLinks = count(markup, /href="\/go\//g)
    assert.equal(count(markup, /<p class="cta-disclosure">/g) - count(markup, /status-badge/g), goLinks, `${p.name} one disclosure line per link`)
    for (const m of markup.matchAll(/<p class="cta-disclosure">([^<]*)<\/p>/g)) assert.ok(m[1].length <= 100, `${p.name} row note stays short: ${m[1]}`)
  }
})

test('PLAT-647: responsive CSS stacks platform rows on phones and lays them out as three columns only on wide screens', () => {
  const css = readFileSync(new URL('./globals.css', import.meta.url), 'utf8')
  const wide = [...css.matchAll(/@media \(min-width: 52rem\) \{([\s\S]*?)\n\}/g)].map((m) => m[1]).join('\n')
  assert.match(wide, /\.platform-card \{[^}]*display: grid;[^}]*grid-template-columns: minmax\(9rem, 12rem\) minmax\(0, 1fr\) minmax\(12rem, 15rem\)/)
  // Outside the wide query the row is a single flex column (stacked card).
  const base = css.replace(/@media[^{]*\{[\s\S]*?\n\}/g, '')
  assert.match(base, /\.platform-card \{[^}]*display: flex;[^}]*flex-direction: column;/)
  assert.doesNotMatch(css, /\.platform-table/)
  assert.match(css, /\.button:focus-visible \{[^}]*outline: 2px solid/)
})

// PLAT-647 part 2: /stack filters and label, /about anchors, disclosure and contact.
test('PLAT-647: /stack is labelled "Platforms" in the nav and H1, and lives at /platforms (Rob 12/1)', async () => {
  assert.equal(HUB_PAGES.stack.path, '/platforms')
  assert.equal(HUB_PAGES.stack.h1, 'Platforms')
  const stack = html(createElement(StackView, { category: null }))
  assert.match(stack, /<nav class="site-nav" aria-label="Site">[\s\S]*?<a href="\/platforms">Platforms<\/a>/)
  assert.doesNotMatch(text(stack), /\bStack\b/)
  assert.match(text(stack), /Filter by track, then click through to a platform to see its listings and apply\./)
  const md = (await import('./platforms/page')).metadata!
  assert.equal(md.alternates?.canonical, `${SITE_ORIGIN}/platforms`)
  assert.equal(md.title, 'Platforms I Use')
})

test('PLAT-647: /stack filter pills are links that keep URL state and mark exactly one active pill with aria-current', () => {
  const cases: [Parameters<typeof StackView>[0]['category'], string, number][] = [
    [null, 'All platforms', 4],
    ['ai-jobs', 'AI data training', 2],
    ['ugc', 'UGC creator work', 2],
  ]
  for (const [category, active, n] of cases) {
    const markup = html(createElement(StackView, { category }))
    const nav = markup.match(/<nav class="tabs" aria-label="Filter platforms by track">([\s\S]*?)<\/nav>/)![1]
    const pills = [...nav.matchAll(/<a\b([^>]*)>([^<]+)<\/a>/g)]
    assert.deepEqual(pills.map((p) => p[2]), ['All platforms', 'AI data training', 'UGC creator work'])
    assert.deepEqual(pills.map((p) => /href="([^"]+)"/.exec(p[1])![1]), ['/platforms', '/platforms?category=ai-jobs', '/platforms?category=ugc'])
    const current = pills.filter((p) => /aria-current="page"/.test(p[1])).map((p) => p[2])
    assert.deepEqual(current, [active], String(category))
    assert.match(markup, new RegExp(`role="status">Showing ${n} platforms${category ? ` for ${active}` : ''}\\.<`))
    // Every row carries its category tag, also when filtered.
    assert.equal(count(markup, /class="platform-category"/g), n)
  }
})

test('PLAT-647: filter pills do not shift layout: active and inactive share border, padding and weight', () => {
  const css = readFileSync(new URL('./globals.css', import.meta.url), 'utf8')
  const activeRules = [...css.matchAll(/\.tabs a\[aria-current="page"\] \{([^}]*)\}/g)].map((m) => m[1]).join('')
  assert.doesNotMatch(activeRules, /padding|border-width|font-weight|font-size|margin/)
  assert.match(css, /\.tabs a:focus-visible \{[^}]*outline: 2px solid/)
})

test('PLAT-647: /about anchors land below the top, sections are separated, and contact actions are buttons', () => {
  const css = readFileSync(new URL('./globals.css', import.meta.url), 'utf8')
  assert.match(css, /\.hub-section\[id\] \{[^}]*scroll-margin-top: 1\.5rem/)
  assert.match(css, /\.about-main \.hub-section \+ \.hub-section \{[^}]*border-top/)
  const about = html(createElement(AboutView))
  assert.match(about, /<section class="hub-section" id="vetting">/)
  assert.match(about, /<section class="hub-section" id="disclosure">/)
  const contact = about.slice(about.indexOf('id="contact"'))
  assert.match(contact, /<a class="button button-secondary" href="mailto:rob@robertcgregory.com">/)
  assert.match(contact, /<a class="button" href="\/platforms">See the platforms I use<\/a>/)
  assert.match(text(about), /I spent more than ten years at GoDaddy and Media Temple/)
})

test('PLAT-647: /about disclosure states the rule once, then one line per platform group', () => {
  const about = html(createElement(AboutView))
  const section = about.slice(about.indexOf('id="disclosure"'), about.indexOf('id="contact"'))
  const t = text(section)
  assert.equal(count(t, /may earn a (referral )?bonus/g), 2, 'the rule plus the micro1 partner line only')
  assert.equal(count(t, /cannot influence who they accept/g), 1)
  assert.ok(t.includes(ROB_REFERRALS_DISCLOSURE))
  assert.equal(count(section, /<li>/g), 2)
  assert.match(t, /micro1 and Mercor:/)
  assert.match(t, /SideShift and Launchpoint:/)
  assert.match(text(about), /Full disclosure/)
})

// Rob 12/1: the platforms page moved from /stack to /platforms. Old links 308 there, filters kept.
test('/stack permanently redirects to /platforms (query string carried by Next)', async () => {
  const cfg = (await import('../next.config')).default
  const r = await cfg.redirects!()
  assert.deepEqual(r, [{ source: '/stack', destination: '/platforms', permanent: true }])
})
