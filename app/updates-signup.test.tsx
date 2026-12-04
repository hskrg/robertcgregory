/**
 * PLAT-871: the public "Get my updates" form (footer and blog pages) and the Nurture desk's guide
 * and sign-up sources. Fixtures only: no database, no network.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import '../test/react-global'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { renderToStaticMarkup } from 'react-dom/server'
import { SiteFooter } from '@/components/site/site-footer'
import { UpdatesSignup } from '@/components/site/updates-signup'
import { AboutView } from '@/components/site/views/about-view'
import { BlogIndexView } from '@/components/site/views/blog-index-view'
import { BlogPostView } from '@/components/site/views/blog-post-view'
import { NurtureGuide, SignupSources, type DeskInfo } from '@/components/staff/desks/newsletter-desk'
import { rcgCsp } from '@/lib/site/security-headers'
import { OPTIN_CONSENT_TEXT } from '@/lib/staff/newsletter/optin-copy'
import type { RcgBlogPost } from '@/lib/staff/data/blog'

const root = join(import.meta.dirname, '..')
const count = (s: string, re: RegExp) => (s.match(re) || []).length
const text = (markup: string) => markup.replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ')
const post = {
  id: 'p', slug: 'p', title: 'How AI Training Screenings Work', date: '2026-12-01', category: 'AI data training', excerpt: 'What to expect.', minutes: 5,
  bodyMarkdown: 'Body text.', active: true, syndication: [], publishedAt: '2026-12-01T14:30:00Z', live: true, faq: [],
} as unknown as RcgBlogPost

test('PLAT-871 form: email and an optional first name, consent in plain sight, nothing pre-ticked, a hidden honeypot', () => {
  const html = renderToStaticMarkup(<UpdatesSignup source="site_footer" />)
  assert.match(html, /<section class="signup"[^>]*data-signup="site_footer"/)
  assert.match(html, /<h2[^>]*>Get my updates<\/h2>/)
  const input = (name: string) => html.match(new RegExp(`<input[^>]*name="${name}"[^>]*>`))?.[0] || ''
  assert.match(input('email'), /type="email"/)
  assert.match(input('email'), /required=""/)
  assert.match(html, /First name \(optional\)/)
  assert.doesNotMatch(input('firstName'), /required/)
  assert.doesNotMatch(html, /type="checkbox"|type="radio"|checked/, 'nothing to tick, so nothing pre-ticked')
  assert.match(html, /<button type="submit" class="button signup-button">Get my updates<\/button>/)
  assert.ok(text(html).includes(OPTIN_CONSENT_TEXT), 'the consent text that is stored is the text shown')
  assert.match(html, /<div class="signup-hp" aria-hidden="true">[\s\S]*name="company"/)
  assert.match(input('company'), /tabindex="-1"/)
  assert.doesNotMatch(text(html), /\b(we|our|us)\b/i, 'first person')
  // Every label is tied to its field.
  for (const m of html.matchAll(/<label[^>]*for="([^"]+)"/g)) assert.ok(html.includes(`id="${m[1]}"`), m[1])
})

test('PLAT-871 form: in the footer of every public page, and once per page on the blog', () => {
  const footer = renderToStaticMarkup(<SiteFooter />)
  assert.equal(count(footer, /data-signup="site_footer"/g), 1)
  assert.equal(count(renderToStaticMarkup(<SiteFooter signup={false} />), /data-signup=/g), 0)
  assert.equal(count(renderToStaticMarkup(<AboutView />), /data-signup="site_footer"/g), 1)
  for (const [html, source] of [
    [renderToStaticMarkup(<BlogIndexView posts={[]} pillar={null} />), 'blog_index'],
    [renderToStaticMarkup(<BlogIndexView posts={[post]} pillar={null} />), 'blog_index'],
    [renderToStaticMarkup(<BlogPostView post={post} />), 'blog_post'],
  ] as const) {
    assert.equal(count(html, /data-signup=/g), 1, `${source}: one form on the page`)
    assert.match(html, new RegExp(`data-signup="${source}"`))
    assert.equal(count(html, /type="email"/g), 1)
  }
})

test('PLAT-871 form: it posts to this site only, so the CSP and the Google tag are untouched; never on Staff', () => {
  const form = readFileSync(join(root, 'components', 'site', 'updates-signup.tsx'), 'utf8')
  assert.match(form, /fetch\("\/api\/newsletter\/optin"/)
  assert.doesNotMatch(form, /https?:\/\//, 'no other origin, no third-party script')
  assert.match(rcgCsp(false), /connect-src 'self'/)
  // Staff pages have their own shell: no public footer, no sign-up form.
  const walk = (dir: string): string[] => {
    const { readdirSync, statSync } = require('node:fs') as typeof import('node:fs')
    return readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : /\.tsx?$/.test(n) && !/\.test\./.test(n) ? [join(dir, n)] : []))
  }
  for (const file of [...walk(join(root, 'app', 'staff')), ...walk(join(root, 'components', 'staff'))]) {
    assert.doesNotMatch(readFileSync(file, 'utf8'), /UpdatesSignup|SiteFooter|updates-signup/, file)
  }
  // Sizes are rem, never under 0.75rem.
  const css = readFileSync(join(root, 'app', 'globals.css'), 'utf8')
  const block = css.slice(css.indexOf('/* PLAT-871: the "Get my updates"'), css.indexOf('.footer-signup {'))
  const sizes = [...block.matchAll(/font-size:\s*([^;]+);/g)].map((m) => m[1]!.trim())
  assert.ok(sizes.length >= 5)
  for (const s of sizes) {
    assert.match(s, /^[\d.]+rem$/, s)
    assert.ok(Number.parseFloat(s) >= 0.75, s)
  }
})

const info = (over: Partial<DeskInfo> = {}): DeskInfo => ({ campaigns: [], me: 'rob@example.com', mailReady: true, writerReady: true, signups: { sources: [], waiting: 0, waitingForStart: 0, lastTest: null }, ...over })
const guide = (i: DeskInfo, over: Partial<Parameters<typeof NurtureGuide>[0]> = {}) => renderToStaticMarkup(<NurtureGuide info={i} busy={false} note="" error="" testedNow={false} onStart={() => {}} {...over} />)

test('PLAT-871 desk: with no sequence, the four steps and one press to start my welcome sequence', () => {
  const html = guide(info())
  const words = text(html)
  assert.match(words, /No sequence yet\. Here is how I start one/)
  for (const step of ['1. Start a sequence', '2. Write or generate the emails', '3. Send a test to myself', '4. Save as active']) assert.ok(words.includes(step), step)
  assert.equal(count(html, /data-guide-step=/g), 4)
  assert.match(html, /<button type="button"[^>]*>Start my welcome sequence<\/button>/)
  assert.match(words, /as a draft with three starter emails, written for me\. A draft sends nothing\./)
  assert.match(words, /Send test to me sends that email to rob@example\.com and to nobody else\. It needs no subscriber\./)
  assert.match(words, /Nothing sends to anyone until step 4\./)
  assert.match(words, /Fix the gaps for me/)
  assert.doesNotMatch(words, /\b(we|our)\b/i)
  assert.doesNotMatch(guide(info({ writerReady: false })), /written for me/)
  assert.match(text(guide(info({ mailReady: false }))), /Sending is not set up yet, so the button is off\./)
  assert.match(guide(info(), { busy: true }), /disabled=""[^>]*>Starting…/)
  assert.match(guide(info(), { error: 'The RCG database refused that.' }), /role="alert"[^>]*>The RCG database refused that\./)
})

test('PLAT-871 desk: a draft shows what is left; a running sequence needs no guide', () => {
  const draft = info({ campaigns: [{ id: 'updates', name: 'Welcome', status: 'draft', subscriberCount: 2, steps: [1, 2, 3] }], signups: { sources: [], waiting: 2, waitingForStart: 2, lastTest: null } })
  const html = guide(draft, { note: 'I added three starter emails.' })
  const words = text(html)
  assert.match(words, /My sequence is a draft\. Here is what is left/)
  assert.doesNotMatch(html, /Start my welcome sequence/, 'already started: no second press')
  assert.match(html, /data-guide-step="1" data-done="yes"/)
  assert.match(words, /3 emails drafted, mine to edit/)
  assert.match(words, /No test yet/)
  assert.match(words, /2 people waiting for this/)
  assert.match(html, /role="status"[^>]*>I added three starter emails\./)
  assert.match(guide(draft, { testedNow: true }), /data-guide-step="3" data-done="yes"/)
  const tested = { ...draft, signups: { ...draft.signups!, lastTest: { campaignId: 'updates', stepIndex: 0, at: '2026-12-04T15:00:00Z' } } }
  assert.match(text(guide(tested)), /Last test Dec 4/)
  assert.equal(guide(info({ campaigns: [{ id: 'updates', name: 'Welcome', status: 'active', subscriberCount: 2, steps: [1] }] })), '')
})

test('PLAT-871 desk: where sign-ups come from, and how many wait for me to start the sequence', () => {
  const none = text(renderToStaticMarkup(<SignupSources signups={{ sources: [], waiting: 0, waitingForStart: 0, lastTest: null }} />))
  assert.match(none, /Where my sign-ups come from/)
  assert.match(none, /No sign-ups yet\. The Get my updates form is in my site footer and on the blog pages\./)
  assert.match(none, /Nobody is waiting for a sequence to start\./)
  const html = renderToStaticMarkup(<SignupSources signups={{ sources: [{ source: 'site_footer', count: 3 }, { source: 'blog_post', count: 1 }, { source: 'csv_import', count: 5 }], waiting: 6, waitingForStart: 4, lastTest: null }} />)
  const words = text(html)
  assert.match(words, /Site footer 3/)
  assert.match(words, /Blog post 1/)
  assert.match(words, /CSV import 5/)
  assert.match(html, /data-waiting="4"/)
  assert.match(words, /4 people signed up and are waiting for me to start the sequence\. They get the first email after I press Save as active\./)
  assert.match(words, /2 people added to a running sequence by import will start at my next Save as active\./)
  assert.match(text(renderToStaticMarkup(<SignupSources signups={{ sources: [{ source: 'site_footer', count: 1 }], waiting: 1, waitingForStart: 1, lastTest: null }} />)), /1 person signed up and is waiting/)
  assert.equal(renderToStaticMarkup(<SignupSources signups={null} />), '')
})
