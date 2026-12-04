import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { buildStaffShell, locateStaffDesk } from '@hskrg/staff-app'
import { StaffHome } from '@hskrg/staff-app/home'
import { signInHeading } from '@hskrg/contracts'
import { deskPlaceholder } from './placeholder'
import { RCG_SIGN_IN_BRAND, RCG_STAFF, RCG_STAFF_MODULES, RCG_VIEWER, rcgStaffBrand } from './rcg-brand'
import { rcgHelpLinks, rcgShell } from './desks'
import { signInNotice } from './sign-in-copy'

test('RCG shell with the default modules: bar Home, Customers, Social, Outbound sequences, SEO, Pool, Analytics, Help', () => {
  const m = rcgShell()
  assert.equal(m.staffLabel, 'RCG Staff')
  // PLAT-871 line 10c: Customers is a desk (an honest empty state), asked off the bar.
  // With @hskrg/staff-app 1.3.1 and later the shell honours offBar and Customers leaves the bar (it has no customers); older copies keep it.
  const honoursOffBar = m.desks.find((d) => d.id === 'customers')!.blurb.startsWith('I have no customers')
  assert.deepEqual(m.bar.map((d) => d.id), ['home', ...(honoursOffBar ? [] : ['customers']), 'social', 'outbound', 'seo', 'pool', 'analytics', 'help'])
  assert.deepEqual(m.desks.map((d) => d.id).sort(), ['admin', 'ads', 'analytics', 'blog', 'brand', 'chat', 'community', 'customers', 'help', 'marketing-scorecard', 'newsletter', 'outbound', 'partnerships', 'pool', 'roles', 'seo', 'sms', 'social'])
  // PLAT-871 line 8: Nurture sequences is on, at /staff/nurture-sequences, not on the bar.
  assert.deepEqual(m.desks.find((d) => d.id === 'newsletter')!.pages.map((p) => [p.label, p.href]), [['Nurture sequences', '/staff/nurture-sequences']])
  // PLAT-862: the SEO desk (robertcgregory.com) is on, at /staff/seo.
  assert.deepEqual(m.desks.find((d) => d.id === 'seo')!.pages.map((p) => p.href), ['/staff/seo'])
  // PLAT-649: Health (shared Admin desk), on the RCG page /staff/health, not on the bar.
  assert.deepEqual(m.desks.find((d) => d.id === 'admin')!.pages.map((p) => [p.label, p.href]), [['Health', '/staff/health'], ['Notifications', '/staff/notifications']])
  assert.deepEqual(m.desks.find((d) => d.id === 'social')!.pages.map((p) => p.label), ['Queue', 'Calendar', 'Write', 'Inbox', 'Library', 'Assets', 'Analytics', 'Competitors', 'Settings', 'Spec'])
  assert.deepEqual(m.desks.find((d) => d.id === 'outbound')!.pages.map((p) => p.href), ['/staff/outbound-sequences'])
  assert.equal(m.desks.find((d) => d.id === 'analytics')!.ownerOnly, true)
})

test('Rob deselects a module and its desk leaves the bar, Home and More', () => {
  const mods = RCG_STAFF_MODULES.filter((x) => x !== 'staff.blog' && x !== 'rcg.pool' && x !== 'analytics' && x !== 'rcg.email_outbound' && x !== 'staff.seo' && x !== 'staff.customers')
  const m = buildStaffShell(rcgStaffBrand(mods), { owner: true, modules: mods })
  assert.deepEqual(m.bar.map((d) => d.id), ['home', 'social', 'outbound', 'help'])
  assert.equal(m.desks.some((d) => ['blog', 'pool', 'analytics', 'seo'].includes(d.id)), false)
  assert.deepEqual(m.desks.find((d) => d.id === 'outbound')!.pages.map((p) => p.label), ['Sequences'])
  assert.deepEqual(RCG_VIEWER.modules, RCG_STAFF_MODULES)
})

test('Home renders the RCG desk cards from the shared Staff home; off desks never show', () => {
  const html = renderToStaticMarkup(createElement(StaffHome, { model: buildStaffShell(RCG_STAFF, RCG_VIEWER) }))
  assert.match(html, /data-staff-brand="rcg"/)
  for (const d of ['customers', 'social', 'ads', 'outbound', 'partnerships', 'seo', 'marketing-scorecard', 'newsletter', 'blog', 'brand', 'analytics', 'chat', 'sms', 'admin', 'pool', 'community', 'roles', 'help']) assert.match(html, new RegExp(`data-desk="${d}"`))
  // Messages switches on by env; Discounts is off (no checkout to discount).
  assert.doesNotMatch(html, /data-desk="(messages|discounts)"/)
})

test('sign-in brand is rcg (contracts 1.3.2); unknown and off desk paths say so; help links only on-desks', () => {
  assert.equal(RCG_SIGN_IN_BRAND, 'rcg')
  assert.equal(signInHeading(RCG_SIGN_IN_BRAND, 'staff'), 'Sign in')
  const m = rcgShell()
  assert.equal(deskPlaceholder(m, '/staff/discounts', locateStaffDesk).id, null)
  assert.equal(deskPlaceholder(m, '/staff/seo', locateStaffDesk).id, 'seo')
  assert.match(signInNotice('password') || '', /no password\. I use Continue with HSKRG Staff/)
  assert.deepEqual(Object.keys(rcgHelpLinks()).sort(), ['customers', 'outbound', 'seo', 'social-accounts', 'social-write'])
})
