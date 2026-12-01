import assert from 'node:assert/strict'
import test from 'node:test'
import '../test/react-global'
import { createElement, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { Metadata } from 'next'
import { referralCopyRules, ROB_REFERRALS_DISCLOSURE, ROB_REFERRALS_UGC_DISCLOSURE } from '@hskrg/rcg'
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
    ['/stack', import('./stack/page')],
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
  assert.ok(text(ugc).includes(ROB_REFERRALS_UGC_DISCLOSURE))
  // UGC pages never carry the micro1/Mercor partner line next to a UGC link, and vice versa.
  assert.ok(!text(ugc).includes(ROB_REFERRALS_DISCLOSURE))
  assert.ok(!text(ai).includes(ROB_REFERRALS_UGC_DISCLOSURE))
})

test('PLAT-553: unconfirmed pay, payout, screening and badge stay hidden; drafts never render', () => {
  const stack = html(createElement(StackView, { category: null }))
  for (const hidden of ['Pay (as listed)', 'Payout', 'Screening', 'Billo', 'Insense', 'JoinBrands', 'DataAnnotation']) {
    assert.ok(!text(stack).includes(hidden), hidden)
  }
  assert.match(text(stack), /Mercor/)
  assert.match(text(stack), /Link coming soon\./)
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
    `${SITE_ORIGIN}/stack`,
    `${SITE_ORIGIN}/ai-jobs`,
    `${SITE_ORIGIN}/ugc`,
    `${SITE_ORIGIN}/about`,
  ])
})
