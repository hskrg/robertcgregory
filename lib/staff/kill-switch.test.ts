/**
 * PLAT-960: RCG Staff under the global social kill switch (SOCIAL_PRODUCTION_ENABLED, fail closed).
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { isSocialProductionEnabled, socialProductionStatus } from '@hskrg/social'
import { rcgPausedAction } from './social-api'

test('the vendored helper is fail closed: only "true" is on', () => {
  assert.equal(isSocialProductionEnabled({}), false)
  assert.equal(isSocialProductionEnabled({ SOCIAL_PRODUCTION_ENABLED: 'yes' }), false)
  assert.equal(isSocialProductionEnabled({ SOCIAL_PRODUCTION_ENABLED: 'true' }), true)
  assert.equal(socialProductionStatus({}).banner, 'Social production paused')
})

test('paused actions: approve, preflight, fill and a real fill-month; the rest stay open', () => {
  for (const action of ['approve', 'preflight', 'fill']) assert.equal(rcgPausedAction({ action }), true, action)
  assert.equal(rcgPausedAction({ action: 'fill-month', weeks: 2 }), true)
  assert.equal(rcgPausedAction({ action: 'fill-month', weeks: 0 }), false, 'the plan writes nothing')
  for (const action of ['write', 'edit', 'cancel', 'fixGaps', 'approveVoiceOverage']) assert.equal(rcgPausedAction({ action }), false, action)
})

test('socialPost checks the switch before any action runs, and GET carries the banner state', () => {
  const src = readFileSync(join(process.cwd(), 'lib/staff/social-api.ts'), 'utf8')
  const post = src.slice(src.indexOf('export async function socialPost('))
  const gate = post.indexOf('socialProductionGate(')
  assert.ok(gate > 0 && gate < post.indexOf('switch (body.action)'))
  assert.match(src, /socialProduction: socialProductionStatus\(env\)/)
})

test('every RCG Social page shows the paused banner, and health has the Social production row', () => {
  const layout = readFileSync(join(process.cwd(), 'app/staff/(desk)/social/layout.tsx'), 'utf8')
  assert.match(layout, /socialProductionStatus\(\)/)
  assert.match(layout, /production\.enabled \? null/)
  assert.match(readFileSync(join(process.cwd(), 'lib/site/health.ts'), 'utf8'), /check\('social-production', 'Social production', isSocialProductionEnabled\(env\)/)
})
