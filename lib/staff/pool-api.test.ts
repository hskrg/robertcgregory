import assert from 'node:assert/strict'
import test from 'node:test'
import { NextRequest } from 'next/server'
import { poolAdd, poolAssign, poolGet, poolJobLinkActive, poolJobLinkSave, poolVerify } from './pool-api'
import { SESSION_COOKIE, signSession } from './session'

const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const req = (path: string, method = 'GET', who?: string) =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), {
    method,
    headers: who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}`, 'content-type': 'application/json' } : {},
    body: method === 'POST' ? '{}' : undefined,
  })
const noMx = async () => false

test('PLAT-577 R3: Pool API is owners only, and Connecting soon without RCG_DATABASE_URL', async () => {
  assert.equal((await poolGet(req('/api/staff/pool'), env, null)).status, 401)
  assert.equal((await poolAdd(req('/api/staff/pool', 'POST', 'someone@example.com'), env, null, noMx)).status, 403)
  for (const r of [
    await poolGet(req('/api/staff/pool', 'GET', 'rob@example.com'), env, null),
    await poolAdd(req('/api/staff/pool', 'POST', 'rob@example.com'), env, null, noMx),
    await poolVerify(req('/api/staff/pool/verify', 'POST', 'rob@example.com'), env, null, noMx),
  ]) {
    assert.equal(r.status, 503)
    assert.match(String(((await r.json()) as { error: string }).error), /Pool is not connected to RCG data yet/)
  }
})

test('PLAT-538: assign and per-job link APIs are owners only, and Connecting soon without the database', async () => {
  const handlers = [
    (r: ReturnType<typeof req>) => poolAssign(r, env, null),
    (r: ReturnType<typeof req>) => poolJobLinkSave(r, env, null),
    (r: ReturnType<typeof req>) => poolJobLinkActive(r, env, null),
  ]
  for (const h of handlers) {
    assert.equal((await h(req('/api/staff/pool/assign', 'POST'))).status, 401)
    assert.equal((await h(req('/api/staff/pool/assign', 'POST', 'someone@example.com'))).status, 403)
    assert.equal((await h(req('/api/staff/pool/assign', 'POST', 'rob@example.com'))).status, 503)
  }
})
