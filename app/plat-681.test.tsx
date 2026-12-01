/**
 * PLAT-681..686: site footer, brand blog template, one shared card, Find projects UI, About
 * disclosure and CTAs, and /ugc -> /ugc-work. Fixtures only: no database, no network.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import '../test/react-global'
import { createElement, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { AboutView } from '@/components/site/views/about-view'
import { AiTrainingView } from '@/components/site/views/ai-training-view'
import { BLOG_EMPTY_TEXT, BlogIndexView } from '@/components/site/views/blog-index-view'
import { BlogPostView } from '@/components/site/views/blog-post-view'
import { FindProjectsView } from '@/components/site/views/find-projects-view'
import { HomeView } from '@/components/site/views/home-view'
import { StackView } from '@/components/site/views/stack-view'
import { UgcView } from '@/components/site/views/ugc-view'
import { markReferralLinks } from '@/lib/blog/template'
import { ROLES_DISCLOSURE, ROLES_PACING_NOTE } from '@/lib/roles/copy'
import { parseRoleFilters, publicRoles } from '@/lib/roles/public'
import { role } from '@/lib/roles/test-fixtures'
import { REFERRAL_LINK_NOTE, SITE_DISCLOSURE } from '@/lib/site/copy'
import { HUB_PAGES, NAV_LINKS, SITE_ORIGIN } from '@/lib/site/pages'
import { OLD_PATHS, rcgRedirects, vercelOldPathRedirects } from '@/lib/site/redirects'
import { rcgLlmsTxt } from '@/lib/site/seo'
import type { RcgBlogPost } from '@/lib/staff/data/blog'

delete process.env.RCG_DATABASE_URL
delete process.env.DATABASE_URL

const html = (el: ReactElement) => renderToStaticMarkup(el)
const text = (markup: string) =>
  markup.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#x27;|&apos;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ')
const count = (s: string, re: RegExp) => (s.match(re) || []).length

const post = (over: Partial<RcgBlogPost> = {}): RcgBlogPost =>
  ({
    id: over.slug || 'p',
    slug: 'p',
    title: 'How AI Training Screenings Work',
    date: '2026-12-01',
    category: 'AI data training',
    excerpt: 'What to expect from an AI-led screening.',
    minutes: 5,
    bodyMarkdown: 'Start with [micro1](https://robertcgregory.com/go/micro1) or read [the guide](/ai-training).\n\n## Next\n\nMore text.',
    active: true,
    syndication: [],
    publishedAt: '2026-12-01T14:30:00Z',
    live: true,
    faq: [{ question: 'How long do projects last?', answer: 'Weeks or months.' }],
    ...over,
  }) as RcgBlogPost

const ctx = { jobLinks: [] }
const LIVE_ROLES = publicRoles(
  [
    role({ id: 'live-micro1', title: 'Python Reviewer' }),
    role({ id: 'live-ugc', type: 'ugc', platform: 'sideshift', externalId: null, linkKind: 'go', linkRef: 'sideshift', title: 'Short Product Videos', domain: 'Generalist' }),
  ],
  ctx,
)
const projects = (sp: Record<string, string> = {}, roles = LIVE_ROLES) => html(createElement(FindProjectsView, { roles, filters: parseRoleFilters(sp) }))

const PAGES: { name: string; el: ReactElement }[] = [
  { name: 'home', el: createElement(HomeView, { latest: [] }) },
  { name: 'platforms', el: createElement(StackView, { category: null }) },
  { name: 'platforms ugc', el: createElement(StackView, { category: 'ugc' }) },
  { name: 'ai-training', el: createElement(AiTrainingView, { posts: [] }) },
  { name: 'ugc-work', el: createElement(UgcView, { posts: [] }) },
  { name: 'about', el: createElement(AboutView) },
  { name: 'blog (empty)', el: createElement(BlogIndexView, { posts: [], pillar: null }) },
  { name: 'blog (posts)', el: createElement(BlogIndexView, { posts: [post({ slug: 'a' }), post({ slug: 'b', title: 'Reading a UGC Brief', category: 'UGC' })], pillar: null }) },
  { name: 'blog post', el: createElement(BlogPostView, { post: post() }) },
  { name: 'find-projects (empty)', el: createElement(FindProjectsView, { roles: [], filters: parseRoleFilters({}) }) },
  { name: 'find-projects (roles)', el: createElement(FindProjectsView, { roles: LIVE_ROLES, filters: parseRoleFilters({}) }) },
]

test('PLAT-681: every page ends with the one site footer: labelled nav with all six pages, Contact, short disclosure with Full disclosure, copyright', () => {
  for (const p of PAGES) {
    const markup = html(p.el)
    assert.equal(count(markup, /<footer class="site-footer">/g), 1, p.name)
    const footer = markup.slice(markup.indexOf('<footer class="site-footer">'), markup.indexOf('</footer>') + 9)
    const nav = footer.match(/<nav class="footer-nav" aria-label="Footer">([\s\S]*?)<\/nav>/)
    assert.ok(nav, `${p.name} labelled footer nav`)
    const links = [...nav[1].matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)].map((m) => [m[2], m[1]])
    assert.deepEqual(links, [
      ['AI training', '/ai-training'],
      ['UGC work', '/ugc-work'],
      ['Find projects', '/find-projects'],
      ['Platforms', '/platforms'],
      ['Blog', '/blog'],
      ['About', '/about'],
    ], p.name)
    assert.match(footer, /aria-labelledby="footer-contact-heading"/, p.name)
    assert.match(footer, /href="mailto:rob@robertcgregory.com"/, p.name)
    assert.ok(text(footer).includes(SITE_DISCLOSURE), p.name)
    assert.match(footer, /<a href="\/about#disclosure">Full disclosure<\/a>/, p.name)
    assert.match(footer, new RegExp(`© ${new Date().getFullYear()} Rob Gregory`), p.name)
    // The long /find-projects disclosure is never repeated in the footer.
    assert.ok(!text(footer).includes(ROLES_DISCLOSURE), p.name)
  }
  const css = readFileSync(new URL('./globals.css', import.meta.url), 'utf8')
  assert.match(css, /\.site-footer \{[^}]*background: var\(--footer-band\);/)
  assert.match(css, /\.site-footer \{[^}]*border-top: 2px solid var\(--gold\);/)
  assert.doesNotMatch(css, /\.site-footer::before/, 'no -100vmax box that would add horizontal scroll')
  assert.match(css, /@media \(min-width: 40rem\) \{\s*\.footer-grid \{[^}]*grid-template-columns:/)
})

test('PLAT-686: /ugc and /ugc/ go to /ugc-work in one hop (Next and vercel.json), and /ugc-work never redirects', () => {
  assert.equal(OLD_PATHS['/ugc'], '/ugc-work')
  const rules = rcgRedirects()
  const exact = (path: string) => rules.find((r) => r.source === path)?.destination
  assert.equal(exact('/ugc'), '/ugc-work')
  assert.equal(exact('/ugc/'), '/ugc-work')
  assert.ok(rules.some((r) => r.source === '/ugc/:path+' && r.destination === '/ugc-work'))
  for (const r of rules) assert.ok(!(r.destination in OLD_PATHS), `${r.source} chains`)
  assert.ok(!rules.some((r) => r.source === '/ugc-work' || r.source === '/ugc-work/:path+'))
  // The trailing-slash strip stays the last rule.
  assert.equal(rules.at(-1)!.source, '/:path+/')
  // Vercel: explicit edge redirects for every old path and its slash forms, so the edge never adds a hop.
  const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8')) as { redirects: { source: string; destination: string; permanent: boolean }[] }
  assert.deepEqual(vercel.redirects, vercelOldPathRedirects())
  for (const from of Object.keys(OLD_PATHS)) {
    for (const src of [from, `${from}/`, `${from}/:path*`]) {
      const r: { source: string; destination: string; permanent: boolean } | undefined = vercel.redirects.find((x) => x.source === src)
      assert.ok(r, src)
      assert.equal(r.destination, OLD_PATHS[from])
      assert.equal(r.permanent, true)
      assert.ok(!r.destination.includes('?'), 'no query in the destination, so ?category= carries over')
    }
  }
})

test('PLAT-686: sitemap and llms.txt list /ugc-work, never /ugc; the page has its canonical, title and H1', async () => {
  const { default: sitemap } = await import('./sitemap')
  const urls = (await sitemap()).map((e) => e.url)
  assert.ok(urls.includes(`${SITE_ORIGIN}/ugc-work`))
  assert.ok(!urls.some((u) => u === `${SITE_ORIGIN}/ugc` || u.startsWith(`${SITE_ORIGIN}/ugc/`)))
  const llms = rcgLlmsTxt([])
  assert.match(llms, /https:\/\/robertcgregory\.com\/ugc-work\n/)
  assert.doesNotMatch(llms, /robertcgregory\.com\/ugc\n/)
  const md = (await import('./ugc-work/page')).metadata!
  assert.equal(md.alternates?.canonical, `${SITE_ORIGIN}/ugc-work`)
  assert.equal((md.openGraph as { url?: string }).url, `${SITE_ORIGIN}/ugc-work`)
  assert.equal(md.title, 'UGC Work')
  assert.equal(HUB_PAGES.ugc.nav, 'UGC work')
  const ugc = html(createElement(UgcView, { posts: [] }))
  assert.match(ugc, /<h1 class="hero-title">UGC work<\/h1>/)
  assert.match(ugc, /data-notice="project-roles"/, 'not-long-term-jobs notice kept')
  assert.equal(count(ugc, /<li><strong class="checklist-lead">/g), 7, 'portfolio checklist kept')
  assert.match(ugc, /href="\/platforms\?category=ugc"/, 'category key stays "ugc"')
  assert.ok(NAV_LINKS.some((l) => l.href === '/ugc-work' && l.label === 'UGC work'))
  // Internal links: nothing points at /ugc any more.
  for (const p of PAGES) assert.doesNotMatch(html(p.el), /href="(https:\/\/robertcgregory\.com)?\/ugc(["\/?#])/, p.name)
  const blogSites = readFileSync(new URL('../lib/staff/blog-sites.ts', import.meta.url), 'utf8')
  assert.match(blogSites, /robertcgregory\.com\/ugc-work'/)
  assert.doesNotMatch(blogSites, /robertcgregory\.com\/ugc'/)
})

/** Every .tsx under components/ and app/, minus tests. */
function sources(dir: string): string[] {
  const out: string[] = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) out.push(...sources(full))
    else if (full.endsWith('.tsx') && !full.endsWith('.test.tsx')) out.push(full)
  }
  return out
}

test('PLAT-683: one shared card component renders every card on the site', () => {
  const root = fileURLToPath(new URL('..', import.meta.url))
  const files = [...sources(join(root, 'components/site')), ...sources(join(root, 'app'))]
  for (const f of files) {
    if (f.endsWith('components/site/card.tsx')) continue
    const src = readFileSync(f, 'utf8')
    assert.doesNotMatch(src, /className="(card|platform-card|role-card)"/, `${f} builds its own card`)
    assert.doesNotMatch(src, /className="button"[^>]*rel="sponsored/, `${f} builds its own referral CTA`)
  }
  for (const f of ['components/site/platform-list.tsx', 'components/site/views/find-projects-view.tsx']) {
    assert.match(readFileSync(join(root, f), 'utf8'), /import \{[^}]*\bCard\b[^}]*\} from "\.\.?\/(\.\.\/)?card"/, f)
  }
  for (const p of PAGES) {
    const markup = html(p.el)
    const cards = count(markup, /<li class="card"/g)
    assert.equal(count(markup, /<div class="card-inner">/g), cards, `${p.name}: every card is the shared component`)
    // Each card with a referral button has the same note right under it.
    const buttons = [...markup.matchAll(/<a class="button" href="([^"]+)" rel="sponsored nofollow[^"]*"[^>]*>[\s\S]*?<\/a><p class="cta-disclosure">([^<]*)<\/p>/g)]
    assert.equal(buttons.length, count(markup, /rel="sponsored nofollow/g) - count(markup, /class="inline-disclosure"/g), p.name)
    for (const b of buttons) assert.equal(b[2], REFERRAL_LINK_NOTE, `${p.name} ${b[1]}`)
  }
  // Mercor's pending state sits inside its card, with a wrapping badge and a short note.
  const stack = html(createElement(StackView, { category: null }))
  const mercor = stack.match(/<li class="card" data-platform="mercor">([\s\S]*?)<\/li>/)![1]
  assert.match(mercor, /<div class="card-action"><div class="cta"><p class="cta-pending"><span class="status-badge">Referral link coming soon<\/span><\/p><p class="cta-pending-note">/)
  const css = readFileSync(new URL('./globals.css', import.meta.url), 'utf8')
  assert.match(css, /\.status-badge \{[^}]*white-space: normal;/)
  assert.match(css, /\.cta \.button \{[^}]*min-height: 2\.75rem;/)
  assert.match(css, /\.button:focus-visible \{[^}]*outline: 2px solid/)
})

test('PLAT-684: Find projects filter bar: labelled Type, Field, Platform and Keyword, "Show projects", and a reset when filtered', () => {
  const page = projects()
  const form = page.match(/<form class="role-filters"[^>]*role="search"[^>]*aria-label="Filter projects"[^>]*>([\s\S]*?)<\/form>/)
  assert.ok(form)
  for (const [id, label] of [['filter-type', 'Type'], ['filter-domain', 'Field'], ['filter-platform', 'Platform'], ['filter-q', 'Keyword']]) {
    assert.match(form[1], new RegExp(`<label for="${id}">${label}</label>`), label)
    assert.match(form[1], new RegExp(`id="${id}"`), label)
  }
  assert.match(form[1], /<button class="button" type="submit">Show projects<\/button>/)
  assert.doesNotMatch(form[1], /Show roles|Clear filters/)
  assert.match(projects({ type: 'ugc' }), /<a class="filter-reset" href="\/find-projects">Clear filters<\/a>/)
  const css = readFileSync(new URL('./globals.css', import.meta.url), 'utf8')
  assert.match(css, /\.role-filters \{[^}]*display: grid;[^}]*grid-template-columns: minmax\(0, 1fr\);/, 'stacked on phones')
  assert.match(css, /@media \(min-width: 60rem\) \{\s*\.role-filters \{[^}]*align-items: end;/, 'one aligned row on desktop')
})

test('PLAT-684: a populated project card has tags, title, summary, pacing note and the View listing & apply CTA with its note', () => {
  const page = projects()
  const card = page.slice(page.indexOf('data-role="live-micro1"'), page.indexOf('data-role="live-ugc"'))
  const tags = [...card.matchAll(/<span class="card-tag">([^<]+)<\/span>/g)].map((m) => m[1])
  assert.deepEqual(tags, ['AI data training', 'Software Engineering', 'micro1'])
  assert.match(card, /<h2 class="card-title" id="project-live-micro1">Python Reviewer<\/h2>/)
  assert.ok(text(card).includes(ROLES_PACING_NOTE))
  assert.match(card, /<a class="button" href="[^"]+" rel="sponsored nofollow noopener noreferrer" target="_blank">View listing &amp; apply<span class="visually-hidden"> \(opens in a new tab\)<\/span><\/a><p class="cta-disclosure">Referral link\. I may earn a bonus if you join\.<\/p>/)
  assert.match(page, /role="status">Showing 2 projects\./)
})

test('PLAT-684: one disclosure block and the notice; empty state with hub links, and a reset when filters are on', () => {
  for (const page of [projects(), projects({}, [])]) {
    assert.equal(text(page).split(ROLES_DISCLOSURE).length - 1, 1)
    assert.equal(count(page, /class="expectation roles-disclosure"/g), 1)
    assert.equal(count(page, /data-notice="project-roles"/g), 1)
  }
  const empty = projects({}, [])
  assert.match(empty, /<div class="empty-state" data-empty="projects"><h2>No open projects right now<\/h2>/)
  for (const href of ['/ai-training', '/ugc-work', '/platforms']) assert.match(empty, new RegExp(`<a class="button button-secondary" href="${href}">`), href)
  assert.doesNotMatch(empty, /Clear filters/)
  // Coming from /ugc-work with ?type=ugc while nothing is live: still a reset.
  assert.match(projects({ type: 'ugc' }, []), /<a class="button" href="\/find-projects">Clear filters<\/a>/)
  const none = projects({ platform: 'turing' })
  assert.match(none, /<h2>No projects match those filters\.<\/h2>/)
  assert.match(none, /href="\/find-projects">Clear filters<\/a>/)
})

test('PLAT-685: /about keeps "How I pick platforms", one full disclosure, and styled contact CTAs with 44px targets', () => {
  const about = html(createElement(AboutView))
  assert.match(about, /<section class="hub-section" id="vetting"><h2>How I pick platforms<\/h2>/)
  assert.equal(count(about, /id="disclosure"/g), 1)
  const main = about.slice(about.indexOf('<main'), about.indexOf('</main>'))
  assert.equal(count(text(main), /may earn/g), 1, 'the bonus point is stated once in the page body')
  assert.match(main, /<div class="contact-actions"><a class="button" href="mailto:rob@robertcgregory.com">Email rob@robertcgregory.com<\/a><a class="button button-secondary" href="\/platforms">See the platforms I use<\/a><\/div>/)
  const css = readFileSync(new URL('./globals.css', import.meta.url), 'utf8')
  assert.match(css, /\.contact-actions \.button,[\s\S]*?\{[^}]*min-height: 2\.75rem;/)
  // PLAT-680: phone and email stay public on home.
  const home = html(createElement(HomeView, { latest: [] }))
  assert.match(home, /href="tel:\+15716002835"/)
  assert.match(home, /href="mailto:rob@robertcgregory.com"/)
})

test('PLAT-682: the blog index and post use the brand-blog structure; referral links in a post carry the note; empty state links the hubs', () => {
  const index = html(PAGES.find((p) => p.name === 'blog (posts)')!.el)
  assert.match(index, /<header class="blog-hero"><p class="eyebrow">Guides<\/p><h1 class="hero-title">Blog<\/h1>/)
  assert.equal(count(index, /<article class="blog-featured">/g), 1)
  assert.equal(count(index, /<li class="blog-card">/g), 1)
  assert.match(index, /"@type":"Blog"/)
  assert.match(index, /"@type":"ItemList"/)
  const empty = html(createElement(BlogIndexView, { posts: [], pillar: null }))
  assert.ok(text(empty).includes(BLOG_EMPTY_TEXT))
  for (const href of ['/ai-training', '/ugc-work', '/platforms']) assert.match(empty, new RegExp(`href="${href}"`), href)
  // Blog is hidden from the header nav while there are no posts, but listed in the footer.
  assert.doesNotMatch(empty.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)![0], /href="\/blog"/)
  const one = html(createElement(BlogPostView, { post: post() }))
  assert.match(one, /<p class="post-back"><a href="\/blog">/)
  assert.match(one, /<span class="post-category">AI data training<\/span>/)
  assert.match(one, /<p class="post-byline">By <a href="\/about">Rob Gregory<\/a><\/p>/)
  assert.match(one, /<aside class="post-author" aria-label="About the author">/)
  for (const type of ['BlogPosting', 'BreadcrumbList', 'FAQPage']) assert.match(one, new RegExp(`"@type":"${type}"`), type)
  assert.match(one, /<a href="https:\/\/robertcgregory\.com\/go\/micro1" rel="sponsored nofollow">micro1<\/a> <span class="inline-disclosure">\(Referral link\. I may earn a bonus if you join\.\)<\/span>/)
  assert.doesNotMatch(one, /href="\/ai-training" rel="sponsored/, 'ordinary links stay plain')
  assert.equal(markReferralLinks('<a href="https://example.com/x">x</a>'), '<a href="https://example.com/x">x</a>')
  assert.match(markReferralLinks('<a href="/go/sideshift" rel="nofollow">s</a>'), /^<a href="\/go\/sideshift" rel="sponsored nofollow">s<\/a> <span class="inline-disclosure">/)
})

test('PLAT-681..686: public copy says Rob Gregory, never RCG or Rob Referrals; first person singular; no em dashes; no money claims', () => {
  for (const p of PAGES) {
    const markup = html(p.el)
    const t = text(markup)
    assert.doesNotMatch(markup, /\bRCG\b|Rob Referrals/, p.name)
    assert.doesNotMatch(t, /\b(we|we're|we've|our|ours|us)\b/i, p.name)
    assert.doesNotMatch(t, /—|–/, p.name)
    assert.doesNotMatch(t, /\$\s?\d|guaranteed|get hired|top earner/i, p.name)
  }
})
