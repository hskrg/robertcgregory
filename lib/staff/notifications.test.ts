/** PLAT-871 line 6: RCG Notifications (alerts list, mutes API before and after the table, banner, Health rows). */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NextRequest } from 'next/server'
import { buildDeskEvent } from '@hskrg/social'
import { staffNotificationFingerprint, type StaffNotification } from '@hskrg/staff-app'
import { rcgSettingsChecks, rcgTableChecks } from '../site/health'
import type { Query } from './data/query'
import { MUTES_TABLE, mutesReadiness, splitByMutes } from './notification-mutes'
import { buildRcgNotifications, healthNotifications, listRcgNotifications, type RcgNotificationSources } from './notifications'
import { mutesDelete, mutesGet, mutesPost, rcgAlertState } from './notifications-api'
import { rcgShell } from './desks'
import { SESSION_COOKIE, signSession } from './session'
import { RcgAlertsList } from '../../components/staff/notifications/alerts'

const root = join(import.meta.dirname, '..', '..')
const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const req = (path: string, who?: string, init: { method?: string; body?: unknown } = {}) =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), {
    method: init.method || 'GET',
    headers: who ? { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}` } : {},
    ...(init.body ? { body: JSON.stringify(init.body) } : {}),
  })

const NONE: RcgNotificationSources = { health: null, checks: [], deskEvents: [], emailSteps: [], failedPosts: [], seo: null }
const ev = (over: Parameters<typeof buildDeskEvent>[0]) => buildDeskEvent({ brand: 'Rob Referrals', workspaceId: 'rob-referrals', ...over })

test('alerts come from failing Health rows, the desk log, referral email steps, failed posts and SEO alerts', () => {
  const items = buildRcgNotifications({
    health: { socialDesk: 'error', blog: 'ok', roles: 'skipped' },
    checks: [
      { id: 'cron', label: 'Cron secret', ok: false, detail: 'CRON_SECRET is missing.' },
      { id: 'mailbox', label: 'Messages mailbox', ok: false, detail: 'Messages is off.', optional: true },
      { id: 'owners', label: 'Staff owners', ok: true, detail: 'set' },
    ],
    deskEvents: [
      ev({ id: 'e1', at: '2026-12-02T10:00:00Z', desk: 'social', action: 'failure', outcome: 'failed', objectId: 'post-1', channel: 'linkedin', error: 'HTTP 401' }),
      ev({ id: 'e2', at: '2026-12-01T10:00:00Z', desk: 'social', action: 'failure', outcome: 'failed', objectId: 'post-2', channel: 'youtube', error: 'quota' }),
      ev({ id: 'e3', at: '2026-12-02T11:00:00Z', desk: 'social', action: 'verify', outcome: 'verified', objectId: 'post-2', channel: 'youtube' }),
      ev({ id: 'e4', at: '2026-12-02T12:00:00Z', desk: 'social', action: 'failure', outcome: 'failed', objectId: 'post-4', channel: 'facebook', error: 'HTTP 500' }),
    ],
    emailSteps: [
      { id: 'q1', toEmail: 'a@example.com', stepIndex: 0, status: 'failed', lastError: 'SMTP 550', at: '2026-12-02T09:00:00Z' },
      { id: 'q2', toEmail: 'b@example.com', stepIndex: 1, status: 'skipped', lastError: 'suppressed', at: '2026-12-02T08:00:00Z' },
    ],
    failedPosts: [
      { id: 'post-1', network: 'linkedin', lastError: 'HTTP 401', at: '2026-12-02T10:00:00Z' },
      { id: 'post-3', network: 'facebook', lastError: 'no page', at: '2026-12-02T07:00:00Z' },
    ],
    seo: { checkedAt: '2026-12-02T06:00:00Z', alerts: [{ key: 'gsc-drop', title: 'Clicks fell 40%', severity: 'high' }] },
    // post-4 failed in the log but its row is published now: RCG has no Resolve, so the live row settles it.
    settled: new Set(['post-4']),
  })
  const ids = items.map((n) => n.id).sort()
  assert.deepEqual(ids, [
    'desk:rob-referrals:social:post-1:failed',
    'health:cron',
    'health:probe:socialDesk',
    'outbound:rob-referrals:q1:failed',
    'outbound:rob-referrals:q2:skipped',
    'seo:rob-referrals:gsc-drop',
    'social:rob-referrals:post:post-3',
  ])
  // post-1 has an open desk log line, so it is listed once; post-2 was verified live, so it is not listed; the optional row never alerts.
  const by = Object.fromEntries(items.map((n) => [n.id, n]))
  assert.equal(by['health:probe:socialDesk'].severity, 'error')
  assert.equal(by['health:cron'].severity, 'warning')
  assert.equal(by['health:cron'].href, '/staff/health')
  assert.equal(by['outbound:rob-referrals:q1:failed'].severity, 'error')
  assert.equal(by['outbound:rob-referrals:q2:skipped'].severity, 'warning')
  assert.match(by['outbound:rob-referrals:q2:skipped'].title, /step 2 to b@example\.com was skipped: suppressed/)
  assert.equal(by['outbound:rob-referrals:q1:failed'].href, '/staff/outbound-sequences')
  assert.equal(by['desk:rob-referrals:social:post-1:failed'].href, '/staff/social')
  assert.equal(by['seo:rob-referrals:gsc-drop'].href, '/staff/seo')
  // RCG label everywhere (PLAT-561), errors first.
  assert.equal(items.every((n) => n.brand === 'RCG'), true)
  assert.equal(items[0].severity, 'error')
  assert.deepEqual(buildRcgNotifications(NONE), [])
})

test('Health rows: the Outbound sending gate and the SEO table; optional rows are marked', async () => {
  const off = rcgSettingsChecks({}, new Date('2026-12-03T15:00:00Z'))
  const gate = off.find((c) => c.id === 'outbound-gate')!
  assert.equal(gate.ok, false)
  assert.match(gate.detail, /ROB_REFERRALS_SENDS_AUTHORIZED/)
  assert.match(gate.detail, /ROB_REFERRALS_WARMUP_START/)
  assert.match(gate.detail, /ROB_REFERRALS_POSTAL_ADDRESS/)
  const on = rcgSettingsChecks({ ROB_REFERRALS_SENDS_AUTHORIZED: 'yes', ROB_REFERRALS_WARMUP_START: '2026-12-01', ROB_REFERRALS_POSTAL_ADDRESS: '1 Main St' }, new Date('2026-12-03T15:00:00Z'))
  assert.equal(on.find((c) => c.id === 'outbound-gate')!.ok, true)
  assert.doesNotMatch(JSON.stringify(on), /1 Main St/)
  assert.deepEqual(off.filter((c) => c.optional).map((c) => c.id).sort(), ['analytics', 'brand-writer', 'indexnow', 'mailbox', 'nurture-mail', 'social-production'])
  // No database: both table rows say so; neither throws.
  const tables = await rcgTableChecks(null)
  assert.deepEqual(tables.map((c) => [c.id, c.ok, Boolean(c.optional)]), [['seo-table', false, false], ['seo-google', false, true], ['mutes-table', false, true], ['nurture-tables', false, true], ['goals-table', false, true], ['competitors-table', false, true]])
  assert.match(tables[2].detail, /Mute is off/)
  // The mutes table missing is not itself an alert (it could not be muted); the SEO table missing is.
  assert.deepEqual(healthNotifications(null, tables).map((n) => n.id), ['health:seo-table'])
})

/** A fake rcg_staff connection: the listed tables exist; rows per statement by pattern. */
function fakeDb(opts: { tables: string[]; mutes?: Record<string, unknown>[] }) {
  const calls: { text: string; params: unknown[] }[] = []
  const mutes = opts.mutes || []
  const q: Query = async (text, params = []) => {
    calls.push({ text, params: params as unknown[] })
    if (/to_regclass/.test(text)) return { rows: [{ present: opts.tables.includes(String((params as unknown[])[0])) }] }
    if (/has_table_privilege/.test(text)) return { rows: [{ s: true, i: true, u: true }] }
    if (/^\s*insert into rcg\.notification_mutes/.test(text)) {
      const p = params as unknown[]
      const i = mutes.findIndex((m) => m.id === p[0])
      const row = { id: p[0], fingerprint: p[2], note: p[3], muted_by: p[4], muted_at: p[5], until: p[6], unmuted_at: null }
      if (i >= 0) mutes[i] = row
      else mutes.push(row)
      return { rows: [] }
    }
    if (/^\s*update rcg\.notification_mutes/.test(text)) {
      const p = params as unknown[]
      const hit = mutes.filter((m) => m.id === p[1] && m.unmuted_at == null && (p.length < 4 || m.fingerprint === p[3]))
      hit.forEach((m) => (m.unmuted_at = 'now'))
      return { rows: hit.map((m) => ({ id: m.id })) }
    }
    if (/from rcg\.notification_mutes/.test(text)) return { rows: mutes.filter((m) => m.unmuted_at == null) }
    if (/from staff_referral_email_queue/.test(text)) return { rows: [{ id: 'q1', to_email: 'a@example.com', step_index: 0, status: 'failed', last_error: 'SMTP 550', updated_at: '2026-12-02T09:00:00Z' }] }
    return { rows: [] }
  }
  return { q, calls, mutes }
}

const FULL_ENV = {
  ...env, RCG_DATABASE_URL: 'x', STAFF_WARP_SECRET: 'w', CRON_SECRET: 'c', R2_ACCOUNT_ID: 'a', R2_ACCESS_KEY_ID: 'k', R2_SECRET_ACCESS_KEY: 's', R2_BACKUP_BUCKET: 'b',
  ROB_REFERRALS_SENDS_AUTHORIZED: 'yes', ROB_REFERRALS_WARMUP_START: '2026-12-01', ROB_REFERRALS_POSTAL_ADDRESS: '1 Main St',
}
const ALERT = 'outbound:rob-referrals:q1:failed'

test('mutes API before the table exists: owners only, GET ready:false, Mute and Unmute answer "not set up"; nothing is written', async () => {
  const { q, calls } = fakeDb({ tables: ['rcg.seo_workspace'] })
  assert.equal((await mutesGet(req('/api/staff/notifications/mutes'), env, q)).status, 401)
  assert.equal((await mutesPost(req('/api/staff/notifications/mutes', 'someone@example.com', { method: 'POST', body: { id: ALERT, note: 'known' } }), env, q)).status, 403)
  const get = await mutesGet(req('/api/staff/notifications/mutes', 'rob@example.com'), env, q)
  assert.equal(get.status, 200)
  const state = (await get.json()) as { ready: boolean; missing: string[]; mutes: unknown[] }
  assert.equal(state.ready, false)
  assert.match(state.missing[0], /rcg\.notification_mutes does not exist yet.*db\/plat-871-rcg-notification-mutes\.sql/)
  const post = await mutesPost(req('/api/staff/notifications/mutes', 'rob@example.com', { method: 'POST', body: { id: ALERT, note: 'known' } }), env, q)
  assert.equal(post.status, 503)
  const body = (await post.json()) as { error: string; ready: boolean }
  assert.match(body.error, /^Mute is not set up yet\./)
  assert.doesNotMatch(body.error, /Connecting soon/)
  assert.equal((await mutesDelete(req(`/api/staff/notifications/mutes?id=${ALERT}`, 'rob@example.com', { method: 'DELETE' }), env, q)).status, 503)
  // No database at all: the same answer, naming the setting.
  const none = await mutesPost(req('/api/staff/notifications/mutes', 'rob@example.com', { method: 'POST', body: { id: ALERT, note: 'known' } }), env, null)
  assert.match(((await none.json()) as { error: string }).error, /RCG_DATABASE_URL is not set/)
  assert.equal(calls.some((c) => /^\s*(insert|update|delete)/i.test(c.text)), false)
  // The page state still lists the alert as open.
  const page = await rcgAlertState(q, FULL_ENV)
  assert.deepEqual(page.open.map((n) => n.id), [ALERT])
  assert.equal(page.mutes.ready, false)
  assert.match(page.text || '', /1 open alert/)
})

test('mutes API with the table: mute needs a note and an open alert, leaves the banner, Unmute is an UPDATE, a changed alert comes back', async () => {
  const db = fakeDb({ tables: ['rcg.seo_workspace', MUTES_TABLE] })
  const post = (body: unknown) => mutesPost(req('/api/staff/notifications/mutes', 'rob@example.com', { method: 'POST', body }), FULL_ENV, db.q)
  assert.equal((await post({ id: ALERT, note: 'no' })).status, 400)
  assert.equal((await post({ id: 'health:gone', note: 'not open' })).status, 404)
  const ok = await post({ id: ALERT, note: 'Known: mailbox quota, fixed Monday' })
  assert.equal(ok.status, 200)
  const { mute } = (await ok.json()) as { mute: { id: string; mutedBy: string; fingerprint: string } }
  assert.equal(mute.mutedBy, 'rob@example.com')
  const items = await listRcgNotifications(db.q, FULL_ENV)
  assert.equal(mute.fingerprint, staffNotificationFingerprint(items.find((n) => n.id === ALERT)!))

  const muted = await rcgAlertState(db.q, FULL_ENV)
  assert.deepEqual(muted.open, [])
  assert.deepEqual(muted.muted.map((m) => [m.id, m.mute.note]), [[ALERT, 'Known: mailbox quota, fixed Monday']])
  assert.equal(muted.text, null)
  assert.equal(muted.mutes.ready, true)

  const del = await mutesDelete(req(`/api/staff/notifications/mutes?id=${encodeURIComponent(ALERT)}`, 'rob@example.com', { method: 'DELETE' }), FULL_ENV, db.q)
  assert.deepEqual(await del.json(), { ok: true, unmuted: 1 })
  assert.equal(db.calls.some((c) => /^\s*delete/i.test(c.text)), false, 'never a DELETE: rcg_staff has none')
  assert.equal((await rcgAlertState(db.q, FULL_ENV)).open.length, 1)

  // Auto-unmute: a mute whose alert changed (another fingerprint) is lifted and the alert is open again.
  db.mutes.push({ id: ALERT + ':x', fingerprint: 'old', note: 'gone', muted_by: 'rob@example.com', muted_at: '2026-12-01T00:00:00Z', until: null, unmuted_at: null })
  const stale: StaffNotification = { ...items.find((n) => n.id === ALERT)!, id: ALERT + ':x' }
  const split = await splitByMutes(db.q, [stale])
  assert.equal(split.open.length, 1)
  assert.equal(db.mutes.find((m) => m.id === ALERT + ':x')!.unmuted_at, 'now')
})

test('readiness names a missing grant; a database that does not answer is not ready', async () => {
  const noGrant: Query = async (text) => (/to_regclass/.test(text) ? { rows: [{ present: true }] } : { rows: [{ s: true, i: false, u: false }] })
  assert.match((await mutesReadiness(noGrant)).missing[0], /rcg_staff cannot insert, update on rcg\.notification_mutes/)
  const down: Query = async () => {
    throw new Error('connect ECONNREFUSED 10.0.0.1')
  }
  const r = await mutesReadiness(down)
  assert.equal(r.ready, false)
  assert.doesNotMatch(JSON.stringify(r), /10\.0\.0\.1/)
  // A dead database never throws out of the list or the page state.
  assert.equal(Array.isArray(await listRcgNotifications(down, env)), true)
  assert.equal((await rcgAlertState(down, env)).mutes.ready, false)
})

test('Notifications sits in Admin next to Health; the list renders with Mute, first person, no "Connecting soon", no "we"', () => {
  assert.deepEqual(rcgShell().desks.find((d) => d.id === 'admin')!.pages.map((p) => p.href), ['/staff/health', '/staff/notifications'])
  const item: StaffNotification = { id: 'health:cron', source: 'fleet', brand: 'RCG', severity: 'warning', title: 'Health: Cron secret. CRON_SECRET is missing.', href: '/staff/health', firstSeen: null, resolved: false }
  const html = renderToStaticMarkup(createElement(RcgAlertsList, { items: [item], onChanged: () => {} }))
  assert.match(html, /data-alert="health:cron"/)
  assert.match(html, />Mute</)
  assert.match(renderToStaticMarkup(createElement(RcgAlertsList, { items: [], onChanged: () => {} })), /Nothing is open/)
  for (const f of ['components/staff/notifications/alerts.tsx', 'app/staff/(desk)/notifications/page.tsx']) {
    const src = readFileSync(join(root, f), 'utf8')
    assert.doesNotMatch(src, /Connecting soon/)
    assert.doesNotMatch(src.replace(/\/\*[\s\S]*?\*\//g, ''), /\b(we|our|us)\b/i, f)
  }
  // The migration grants no DELETE and the app never asks for one.
  const sql = readFileSync(join(root, 'db/plat-871-rcg-notification-mutes.sql'), 'utf8').replace(/^\s*--.*$/gm, '')
  assert.match(sql, /grant select, insert, update on rcg\.notification_mutes to rcg_staff/)
  assert.doesNotMatch(sql, /delete|drop|truncate/i)
  assert.doesNotMatch(readFileSync(join(root, 'lib/staff/notification-mutes.ts'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''), /delete from/i)
})
