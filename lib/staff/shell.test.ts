import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { buildStaffShell, locateStaffDesk } from '@hskrg/staff-app'
import { StaffHome } from '@hskrg/staff-app/home'
import { deskPlaceholder } from './placeholder'
import { RCG_STAFF } from './rcg-brand'
import { signInNotice } from './sign-in-copy'

test('RCG shell: bar is Home, Social, Outbound, Pool, Help; no Analytics, no other shared desks', () => {
  const m = buildStaffShell(RCG_STAFF, { owner: true })
  assert.equal(m.staffLabel, 'RCG Staff')
  assert.deepEqual(m.bar.map((d) => d.id), ['home', 'social', 'outbound', 'pool', 'help'])
  assert.deepEqual(m.desks.map((d) => d.id).sort(), ['blog', 'brand', 'community', 'help', 'outbound', 'pool', 'roles', 'social'])
  assert.deepEqual(m.desks.find((d) => d.id === 'social')!.pages.map((p) => p.label), ['Queue', 'Write', 'Assets', 'Accounts'])
})

test('Home renders every RCG desk card from the shared Staff home', () => {
  const html = renderToStaticMarkup(createElement(StaffHome, { model: buildStaffShell(RCG_STAFF, { owner: true }) }))
  assert.match(html, /data-staff-brand="rcg"/)
  for (const d of ['social', 'outbound', 'blog', 'brand', 'pool', 'community', 'roles', 'help']) assert.match(html, new RegExp(`data-desk="${d}"`))
  assert.doesNotMatch(html, /data-desk="(customers|ads|seo|analytics|messages)"/)
  assert.match(html, /href="\/staff\/pool"/)
})

test('desk placeholders name the desk and say it has not moved yet; unknown paths say so', () => {
  const m = buildStaffShell(RCG_STAFF, { owner: true })
  const p = deskPlaceholder(m, '/staff/social/write', locateStaffDesk)
  assert.deepEqual([p.id, p.title], ['social', 'Social: Write'])
  assert.match(p.body, /not moved to RCG Staff yet/)
  assert.equal(deskPlaceholder(m, '/staff/pool', locateStaffDesk).title, 'Pool')
  assert.equal(deskPlaceholder(m, '/staff/nowhere', locateStaffDesk).id, null)
  assert.match(signInNotice('password') || '', /Google only/)
})
