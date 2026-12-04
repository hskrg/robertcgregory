/**
 * PLAT-871 line 10: Social Settings, Analytics, Competitors and Inbox, the four pages Business
 * Rocket has. No database here: the SQL is checked by shape, and the real-Postgres run is in
 * plat-871-social-extras-pg.test.ts.
 */
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NextRequest } from 'next/server'
import { ROB_REFERRAL_CHANNELS } from '@hskrg/rcg'
import { RcgCompetitorsPanel } from '../../components/staff/social/competitors-panel'
import { rcgTableChecks } from '../site/health'
import { rcgHelpLinks } from './desks'
import { rcgStaffBrand } from './rcg-brand'
import { rcgSocialApi } from './social-adapter'
import { SESSION_COOKIE, signSession } from './session'
import { competitorsDelete, competitorsGet, competitorsPost, inboxGet } from './social-extras/api'
import { COMPETITORS_TABLE, competitorsReadiness, parseCompetitor } from './social-extras/competitors'
import { RCG_INBOX_EMPTY_NOTE, rcgInbox } from './social-extras/inbox'
import { rcgChannelSettings, rcgSocialRules } from './social-extras/settings'
import { RCG_SOCIAL_ANALYTICS_HREF, RCG_SOCIAL_SUMMARY_SQL, rcgSocialSummary } from './social-extras/summary'

const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const cookie = (who: string) => ({ cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}` })
const req = (path: string, init: { method?: string; body?: unknown; who?: string } = {}) =>
  new NextRequest(new URL(path, 'https://robertcgregory.com'), {
    method: init.method || 'GET',
    headers: { ...(init.who ? cookie(init.who) : {}), ...(init.body ? { 'content-type': 'application/json' } : {}) },
    ...(init.body ? { body: JSON.stringify(init.body) } : {}),
  })
const root = join(import.meta.dirname, '..', '..')

/** A fake rcg_staff connection: the table is there or not, and every statement is recorded. */
function fakeDb(opts: { table: boolean; rights?: { s: boolean; i: boolean; u: boolean } }) {
  const sql: string[] = []
  const q = async (text: string, params: unknown[] = []) => {
    sql.push(text)
    if (/to_regclass/.test(text)) return { rows: [{ present: opts.table }] }
    if (/has_table_privilege/.test(text)) return { rows: [opts.rights ?? { s: true, i: true, u: true }] }
    if (/^insert into rcg\.social_competitors/.test(text)) return { rows: [{ id: params[0], platform: params[2], handle: params[3], notes: params[4], added_by: params[5], created_at: '2026-12-03T10:00:00Z', updated_at: '2026-12-03T10:00:00Z' }] }
    if (/^update rcg\.social_competitors/.test(text)) return { rows: [{ id: params[1] }] }
    if (/^select id, platform/.test(text)) return { rows: [{ id: 'comp_1', platform: 'linkedin', handle: '@someone', notes: 'Posts daily', added_by: 'rob@example.com', created_at: '2026-12-01T10:00:00Z', updated_at: '2026-12-02T10:00:00Z' }] }
    return { rows: [] }
  }
  return { q: q as never, sql }
}

test('the Social desk lists Inbox, Analytics, Competitors and Settings, each with a page file; Accounts redirects to Settings', () => {
  const pages = rcgStaffBrand().pages!.social
  for (const name of ['inbox', 'analytics', 'competitors', 'settings']) {
    assert.ok(pages.some((p) => p.href === `/staff/social/${name}`), name)
    assert.ok(existsSync(join(root, 'app/staff/(desk)/social', name, 'page.tsx')), name)
  }
  assert.equal(pages.some((p) => p.href === '/staff/social/accounts'), false)
  const accounts = readFileSync(join(root, 'app/staff/(desk)/social/accounts/page.tsx'), 'utf8')
  assert.match(accounts, /redirect\(`\/staff\/social\/settings/)
  assert.equal(rcgHelpLinks()['social-accounts'], '/staff/social/settings')
  // With the extras module off, only the core pages show.
  assert.deepEqual(rcgStaffBrand(['staff.social']).pages!.social.map((p) => p.label), ['Queue', 'Calendar', 'Write'])
})

test('Settings: one row per channel from the rules the desk enforces; first person; says there is no ads account', () => {
  const rows = rcgChannelSettings()
  assert.deepEqual(rows.map((r) => r.channel), ROB_REFERRAL_CHANNELS.map((c) => c.key))
  const by = Object.fromEntries(rows.map((r) => [r.channel, r]))
  assert.equal(by.linkedin.route, 'Directly, from the connection on hskrg.com')
  assert.equal(by.instagram.route, 'Through my RCG Buffer login')
  assert.equal(by.youtube.weeklyCap, '4 posts a week')
  assert.equal(by.youtube.shortsCap, '3 Shorts a week')
  assert.equal(by.youtube.longCap, '1 long video a week')
  assert.equal(by.linkedin.shortsCap, 'No separate limit')
  for (const r of rows) assert.notEqual(r.formats, 'None', r.channel)
  const rules = rcgSocialRules()
  const text = rules.map((r) => `${r.label} ${r.value}`).join(' ')
  assert.match(text, /Ads are off for every brand/)
  // The only "we" is the quoted word in the voice rule itself.
  assert.doesNotMatch(text.replace('never "we"', ''), /\b(we|our|us)\b/i)
  assert.doesNotMatch(text, /connecting soon/i)
})

test('Analytics: one read-only SELECT on my posts; every channel gets a row; totals add up', async () => {
  assert.match(RCG_SOCIAL_SUMMARY_SQL, /^select network,/)
  assert.match(RCG_SOCIAL_SUMMARY_SQL, /from rcg\.social_posts group by network$/)
  assert.doesNotMatch(RCG_SOCIAL_SUMMARY_SQL, /\b(insert|update|delete)\b/i)
  const sql: string[] = []
  const q = async (text: string) => {
    sql.push(text)
    return { rows: [{ network: 'linkedin', published7: 2, published30: 9, scheduled: 3, awaiting_ok: 1, failed30: 0 }, { network: 'youtube', published7: 1, published30: 4, scheduled: 2, awaiting_ok: 0, failed30: 1 }] }
  }
  const s = await rcgSocialSummary(q as never)
  assert.equal(sql.length, 1)
  assert.deepEqual(s.rows.map((r) => r.channel), ROB_REFERRAL_CHANNELS.map((c) => c.key))
  assert.deepEqual(s.rows.find((r) => r.channel === 'facebook'), { channel: 'facebook', label: 'Facebook', published7: 0, published30: 0, scheduled: 0, awaitingOk: 0, failed30: 0 })
  assert.deepEqual(s.total, { published7: 3, published30: 13, scheduled: 5, awaitingOk: 1, failed30: 1 })
  assert.equal(RCG_SOCIAL_ANALYTICS_HREF, '/staff/analytics?metric=social.posts_published&focus=social.posts_published&brandId=rcg')
  const page = readFileSync(join(root, 'app/staff/(desk)/social/analytics/page.tsx'), 'utf8')
  assert.match(page, /Not collected for my accounts/)
})

test('Inbox: owners only; empty with what it would show and what it needs; no thread made up; no Sync or Reply', async () => {
  assert.equal(inboxGet(req('/api/staff/social/inbox'), env).status, 401)
  assert.equal(inboxGet(req('/api/staff/social/inbox', { who: 'someone@example.com' }), env).status, 403)
  const res = inboxGet(req('/api/staff/social/inbox', { who: 'rob@example.com' }), env)
  assert.equal(res.status, 200)
  const body = (await res.json()) as ReturnType<typeof rcgInbox>
  assert.deepEqual(body.threads, [])
  assert.equal(body.collecting, false)
  assert.equal(body.emptyNote, RCG_INBOX_EMPTY_NOTE)
  assert.match(RCG_INBOX_EMPTY_NOTE, /No comments are collected for my accounts yet/)
  assert.match(RCG_INBOX_EMPTY_NOTE, /What it needs:/)
  for (const ch of ['YouTube', 'LinkedIn', 'Facebook and Instagram']) assert.ok(RCG_INBOX_EMPTY_NOTE.includes(`- ${ch}:`), ch)
  assert.doesNotMatch(RCG_INBOX_EMPTY_NOTE, /connecting soon|\b(we|our)\b/i)
  const calls: string[] = []
  const api = rcgSocialApi(async (url) => {
    calls.push(url)
    return new Response(JSON.stringify(rcgInbox()), { status: 200 })
  })
  assert.deepEqual((await api.inbox!()).threads, [])
  assert.deepEqual(calls, ['/api/staff/social/inbox'])
  assert.equal(api.syncInbox, undefined)
  assert.equal(api.replyInbox, undefined)
})

test('Competitors input: platform from the list, a handle, limits, in plain words', () => {
  assert.deepEqual(parseCompetitor({ platform: 'LinkedIn', handle: '  @some   one ', notes: ' n ' }), { platform: 'linkedin', handle: '@some one', notes: 'n' })
  assert.deepEqual(parseCompetitor({ platform: 'myspace', handle: '@a' }), { error: 'Pick a platform from the list.' })
  assert.deepEqual(parseCompetitor({ platform: 'x', handle: ' ' }), { error: 'Type the account handle or page name.' })
  assert.match((parseCompetitor({ platform: 'x', handle: 'a'.repeat(121) }) as { error: string }).error, /too long \(120/)
  assert.match((parseCompetitor({ platform: 'x', handle: '<b>' }) as { error: string }).error, /cannot contain/)
  assert.match((parseCompetitor({ platform: 'x', handle: '@a', notes: 'n'.repeat(2001) }) as { error: string }).error, /too long \(2000/)
})

test('Competitors readiness: no database, no table, missing grant and ready each say what to do', async () => {
  assert.match((await competitorsReadiness(null)).missing[0], /RCG_DATABASE_URL is not set/)
  const none = await competitorsReadiness(fakeDb({ table: false }).q)
  assert.equal(none.ready, false)
  assert.match(none.missing[0], /rcg\.social_competitors does not exist yet\. It comes with the migration db\/plat-871-rcg-social-competitors\.sql/)
  assert.match((await competitorsReadiness(fakeDb({ table: true, rights: { s: true, i: false, u: false } }).q)).missing[0], /rcg_staff cannot insert, update on rcg\.social_competitors/)
  assert.deepEqual(await competitorsReadiness(fakeDb({ table: true }).q), { ready: true, missing: [] })
  const broken = (async () => {
    throw new Error('connect ECONNREFUSED 10.0.0.1')
  }) as never
  assert.deepEqual((await competitorsReadiness(broken)).missing, ['The RCG database did not answer. Try again in a minute.'])
})

test('Competitors API: owners only; before the table GET says what is missing and writes answer 503 without writing', async () => {
  assert.equal((await competitorsGet(req('/api/staff/social/competitors'), env, null)).status, 401)
  assert.equal((await competitorsPost(req('/api/staff/social/competitors', { method: 'POST', body: { platform: 'x', handle: '@a' }, who: 'someone@example.com' }), env, null)).status, 403)
  const db = fakeDb({ table: false })
  const got = await competitorsGet(req('/api/staff/social/competitors', { who: 'rob@example.com' }), env, db.q)
  assert.equal(got.status, 200)
  const body = (await got.json()) as { ready: boolean; missing: string[]; competitors: unknown[] }
  assert.equal(body.ready, false)
  assert.equal(body.competitors.length, 0)
  assert.match(body.missing[0], /does not exist yet/)
  const post = await competitorsPost(req('/api/staff/social/competitors', { method: 'POST', body: { platform: 'x', handle: '@a' }, who: 'rob@example.com' }), env, db.q)
  assert.equal(post.status, 503)
  assert.match(((await post.json()) as { error: string }).error, /^The watchlist is not set up yet\. The table rcg\.social_competitors does not exist yet/)
  assert.equal((await competitorsDelete(req('/api/staff/social/competitors?id=comp_1', { method: 'DELETE', who: 'rob@example.com' }), env, db.q)).status, 503)
  assert.equal(db.sql.some((s) => /^(insert|update|delete)/i.test(s.trim())), false)
  // A bad form answer comes first, in plain words.
  assert.equal((await competitorsPost(req('/api/staff/social/competitors', { method: 'POST', body: { platform: 'nope', handle: '@a' }, who: 'rob@example.com' }), env, db.q)).status, 400)
})

test('Competitors API with the table: list, add (an upsert), remove (an UPDATE, never a DELETE)', async () => {
  const db = fakeDb({ table: true })
  const got = (await (await competitorsGet(req('/api/staff/social/competitors', { who: 'rob@example.com' }), env, db.q)).json()) as { ready: boolean; competitors: Array<{ id: string; handle: string }> }
  assert.equal(got.ready, true)
  assert.deepEqual(got.competitors.map((c) => [c.id, c.handle]), [['comp_1', '@someone']])
  const post = await competitorsPost(req('/api/staff/social/competitors', { method: 'POST', body: { platform: 'youtube', handle: '@other', notes: 'Weekly long videos' }, who: 'rob@example.com' }), env, db.q)
  assert.equal(post.status, 200)
  const saved = ((await post.json()) as { competitor: { id: string; platform: string; handle: string; addedBy: string } }).competitor
  assert.match(saved.id, /^comp_[0-9a-f]{20}$/)
  assert.deepEqual([saved.platform, saved.handle, saved.addedBy], ['youtube', '@other', 'rob@example.com'])
  const del = await competitorsDelete(req('/api/staff/social/competitors?id=comp_1', { method: 'DELETE', who: 'rob@example.com' }), env, db.q)
  assert.deepEqual(await del.json(), { ok: true, removed: 1 })
  assert.equal((await competitorsDelete(req('/api/staff/social/competitors', { method: 'DELETE', who: 'rob@example.com' }), env, db.q)).status, 400)
  const writes = db.sql.filter((s) => !/^select/i.test(s.trim()))
  assert.equal(writes.length, 2)
  assert.match(writes[0], /on conflict \(platform, lower\(handle\)\) do update/)
  assert.match(writes[1], /^update rcg\.social_competitors set removed_at = now\(\)/)
  assert.equal(db.sql.some((s) => /\bdelete\s+from\b/i.test(s)), false)
  assert.equal(COMPETITORS_TABLE, 'rcg.social_competitors')
})

test('Competitors page: not set up shows what it would hold and what is missing with the form off; set up lists my notes', () => {
  const off = renderToStaticMarkup(React.createElement(RcgCompetitorsPanel, { initial: { ready: false, missing: ['The table rcg.social_competitors does not exist yet. It comes with the migration db/plat-871-rcg-social-competitors.sql.'], competitors: [] } }))
  assert.match(off, /data-competitors-missing/)
  assert.match(off, /The watchlist is not set up yet/)
  assert.match(off, /db\/plat-871-rcg-social-competitors\.sql/)
  assert.match(off, /<select[^>]*disabled/)
  assert.doesNotMatch(off, /data-competitors-list|connecting soon/i)
  const on = renderToStaticMarkup(
    React.createElement(RcgCompetitorsPanel, { initial: { ready: true, missing: [], competitors: [{ id: 'comp_1', platform: 'linkedin', handle: '@someone', notes: 'Posts daily', addedBy: 'rob@example.com', createdAt: '', updatedAt: '' }] } }),
  )
  assert.match(on, /data-competitor="comp_1"/)
  assert.match(on, /@someone/)
  assert.match(on, /Posts daily/)
  assert.doesNotMatch(on, /data-competitors-missing/)
  assert.doesNotMatch(on, /\b(we|our)\b/i)
  const empty = renderToStaticMarkup(React.createElement(RcgCompetitorsPanel, { initial: { ready: true, missing: [], competitors: [] } }))
  assert.match(empty, /I am not watching any account yet/)
})

test('Health: the competitors table is an optional row that names the migration', async () => {
  const rows = await rcgTableChecks(null, {})
  const row = rows.find((r) => r.id === 'competitors-table')!
  assert.equal(row.ok, false)
  assert.equal(row.optional, true)
  assert.match(row.detail, /^Social > Competitors is off\./)
  const sql = readFileSync(join(root, 'db/plat-871-rcg-social-competitors.sql'), 'utf8')
  assert.match(sql, /create table if not exists rcg\.social_competitors/)
  assert.match(sql, /grant select, insert, update on rcg\.social_competitors to rcg_staff;/)
  assert.doesNotMatch(sql.replace(/^\s*--.*$/gm, ''), /\b(drop|delete|truncate|alter)\b/i)
})
