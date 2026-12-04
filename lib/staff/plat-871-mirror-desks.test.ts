/**
 * PLAT-871 line 10c and 10d: the desks the other brands have. Customers, Website chat and
 * Customer Support are honest empty states; Partnerships shows the programs I refer for; Ads is
 * present and off; Discounts is not mounted (no checkout).
 */
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ADS_OFF_LABEL, googleAdsSurface, metaAdsSurface } from '@hskrg/contracts'
import { ROB_PROGRAMS, type RobProgramStats } from '@hskrg/rcg'
import { RcgEmptyDesk } from '../../components/staff/mirror/empty-desk'
import { rcgShell } from './desks'
import { RCG_DISCOUNTS_DECISION, RCG_MIRROR_DESKS } from './mirror-desks'
import { loadRcgPartnerships, rcgPartnerPrograms } from './partnerships'
import { RCG_DESK_BLURBS, RCG_STAFF_MODULES, rcgStaffBrand } from './rcg-brand'
import { buildStaffShell } from '@hskrg/staff-app'

const root = join(import.meta.dirname, '..', '..')
const page = (rel: string) => join(root, 'app/staff/(desk)', rel, 'page.tsx')

test('the five desks are on the shell, each with its own page; Discounts is not', () => {
  const m = rcgShell({})
  const href = (id: string) => m.desks.find((d) => d.id === id)?.pages.map((p) => p.href)
  assert.deepEqual(href('customers'), ['/staff/customers'])
  assert.deepEqual(href('chat'), ['/staff/chat'])
  assert.deepEqual(href('sms'), ['/staff/sms'])
  assert.deepEqual(href('partnerships'), ['/staff/partnerships'])
  assert.deepEqual(href('ads'), ['/staff/social/ads'])
  assert.equal(href('discounts'), undefined)
  for (const rel of ['customers', 'chat', 'sms', 'partnerships', 'social/ads']) assert.ok(existsSync(page(rel)), rel)
  assert.equal(existsSync(page('discounts')), false)
  // Each one can be turned off again by deleting its line.
  const mods = RCG_STAFF_MODULES.filter((x) => !['staff.customers', 'staff.chat', 'staff.sms', 'staff.partnerships', 'staff.ads'].includes(x))
  const off = buildStaffShell(rcgStaffBrand(mods), { owner: true, modules: mods })
  assert.equal(off.desks.some((d) => ['customers', 'chat', 'sms', 'partnerships', 'ads'].includes(d.id)), false)
})

test('Customers, Website chat and Customer Support: an honest empty state that says what it would show and what it takes', () => {
  for (const desk of Object.values(RCG_MIRROR_DESKS)) {
    const all = pagesOn()
    const html = renderToStaticMarkup(React.createElement(RcgEmptyDesk, { desk, on: (h: string) => all.has(h) }))
    assert.match(html, new RegExp(`data-empty-desk="${desk.id}"`))
    assert.match(html, /Nothing to show, and that is correct/)
    assert.match(html, /What this desk would show/)
    assert.match(html, /What it would take/)
    assert.ok(desk.wouldShow.length >= 3 && desk.needs.length >= 3, desk.id)
    const text = JSON.stringify(desk)
    assert.doesNotMatch(text, /connecting soon|coming soon/i, desk.id)
    assert.doesNotMatch(text, /\b(we|our|us)\b/i, desk.id)
    // No number, name or row that is not real: the page has no table and no list of people.
    assert.doesNotMatch(html, /<table|<tr/)
    const src = readFileSync(page(desk.id), 'utf8')
    assert.match(src, new RegExp(`deskId="${desk.id}"`))
  }
  assert.match(RCG_MIRROR_DESKS.customers.empty, /I have no customers\. robertcgregory\.com sells nothing/)
  assert.match(RCG_MIRROR_DESKS.chat.empty, /no chat box on robertcgregory\.com/)
  assert.match(RCG_MIRROR_DESKS.sms.empty, /no text message line/)
  // Links to a desk that is off are left out.
  const none = renderToStaticMarkup(React.createElement(RcgEmptyDesk, { desk: RCG_MIRROR_DESKS.customers, on: () => false }))
  assert.doesNotMatch(none, /Where the people I do have are/)
  const some = renderToStaticMarkup(React.createElement(RcgEmptyDesk, { desk: RCG_MIRROR_DESKS.customers, on: (h: string) => h === '/staff/pool' }))
  assert.match(some, /href="\/staff\/pool"/)
  assert.doesNotMatch(some, /nurture-sequences/)
})

function pagesOn(): Set<string> {
  return new Set(rcgShell({}).desks.flatMap((d) => d.pages.map((p) => p.href)))
}

test('Discounts is a decision, not a desk: it says what it is elsewhere, why not here and what it would take', () => {
  assert.match(RCG_DISCOUNTS_DECISION.elsewhere, /Stripe promo codes/)
  assert.match(RCG_DISCOUNTS_DECISION.whyNot, /no checkout/)
  assert.equal(RCG_DISCOUNTS_DECISION.wouldTake.length, 3)
})

test('Partnerships: every program I refer for, with its link state and the Pool numbers; n/a when the Pool cannot be read', async () => {
  const none = rcgPartnerPrograms(null)
  assert.deepEqual(none.map((p) => p.id), ROB_PROGRAMS.map((p) => p.id))
  assert.equal(none.every((p) => p.stats === null), true)
  const micro1 = none.find((p) => p.id === 'micro1-experts')!
  assert.deepEqual([micro1.linkOk, micro1.linkState, micro1.audience], [true, 'Saved link', 'People (experts and creators)'])
  assert.equal(micro1.goUrl, 'https://robertcgregory.com/go/micro1')
  const pending = ROB_PROGRAMS.find((p) => p.linkMode === 'pending')
  if (pending) {
    const row = none.find((p) => p.id === pending.id)!
    assert.deepEqual([row.linkOk, row.linkState], [false, 'No link yet'])
    assert.equal(row.linkNote, pending.linkNote)
  }
  const perJob = ROB_PROGRAMS.find((p) => p.linkMode === 'per_job')!
  const stat = (id: string, over: Partial<RobProgramStats>): RobProgramStats => ({ id, label: id, poolType: 'expert', linkMode: 'asset', assetUrl: null, goUrl: null, linkNote: '', kit: 'referral', sequence: '', jobLinks: 0, poolSize: 0, verified: 0, ready: 0, suppressed: 0, sent: 0, replies: 0, optOuts: 0, ...over }) as RobProgramStats
  const withStats = rcgPartnerPrograms([stat('micro1-experts', { poolSize: 71, ready: 2, sent: 5, replies: 1 }), stat(perJob.id, { linkMode: 'per_job', jobLinks: 2 })])
  assert.deepEqual(withStats.find((p) => p.id === 'micro1-experts')!.stats, { poolSize: 71, ready: 2, sent: 5, replies: 1 })
  const job = withStats.find((p) => p.id === perJob.id)!
  assert.deepEqual([job.linkOk, job.linkState], [true, '2 per-job links'])
  assert.deepEqual([rcgPartnerPrograms([stat(perJob.id, { linkMode: 'per_job', jobLinks: 0 })]).find((p) => p.id === perJob.id)!.linkOk], [false])

  const noDb = await loadRcgPartnerships(null)
  assert.match(noDb.problem, /RCG_DATABASE_URL is not set/)
  assert.equal(noDb.programs.length, ROB_PROGRAMS.length)
  const broken = await loadRcgPartnerships((async () => {
    throw new Error('connect ECONNREFUSED 10.0.0.1')
  }) as never)
  assert.equal(broken.problem, 'The RCG database did not answer. Try again in a minute.')
  const src = readFileSync(page('partnerships'), 'utf8')
  assert.match(src, /nobody promotes me, because I sell nothing/)
  assert.match(src, /I show no amount/)
  assert.doesNotMatch(src, /\b(we|our)\b/i)
})

test('Ads is present and off: the shared ad surfaces say Ads off for RCG, and the page connects nothing', () => {
  assert.equal(ADS_OFF_LABEL, 'Ads off')
  assert.deepEqual(googleAdsSurface('rob-referrals'), { label: 'Ads off', canConnect: false, connected: false })
  assert.deepEqual(metaAdsSurface('rob-referrals'), { label: 'Ads off', canConnect: false, connected: false })
  const src = readFileSync(page('social/ads'), 'utf8')
  assert.match(src, /deskId="ads"/)
  assert.match(src, /I do not run paid ads/)
  assert.doesNotMatch(src, /<button|<form|fetch\(|oauth/i)
  assert.doesNotMatch(src, /from "@hskrg\/ads/)
})

test('the Home cards describe RCG, not the other brands, and Customers is asked off the bar (takes effect with staff-app 1.3.1)', () => {
  const brand = rcgStaffBrand() as ReturnType<typeof rcgStaffBrand> & { blurbs?: Record<string, string>; offBar?: string[] }
  assert.deepEqual(brand.offBar, ['customers'])
  assert.deepEqual(Object.keys(brand.blurbs || {}).sort(), ['ads', 'chat', 'customers', 'partnerships', 'sms'])
  for (const [id, text] of Object.entries(RCG_DESK_BLURBS)) {
    assert.doesNotMatch(text, /\b(we|our|us)\b|Operator lines|Fleet|Stripe|connecting soon/i, id)
    assert.ok(text.length <= 160, id)
  }
  assert.match(RCG_DESK_BLURBS.customers, /^I have no customers/)
  // What the vendored shell does with them: 1.3.1 and later show my text and drop Customers from the bar; older copies ignore both.
  const m = rcgShell({})
  const card = m.desks.find((d) => d.id === 'sms')!.blurb
  const applies = card === RCG_DESK_BLURBS.sms
  assert.equal(m.bar.some((d) => d.id === 'customers'), !applies)
  assert.equal(/Operator lines/.test(card), !applies)
})
