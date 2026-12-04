/**
 * PLAT-871 Outbound: the prospects, the writer and the red / green checklist. No database and no
 * model here (both are stand-ins); the real-Postgres run as rcg_staff is outbound-writer-pg.test.ts.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { NextRequest } from 'next/server'
import { ROB_PROGRAMS, ROB_REFERRALS_DISCLOSURE, programLink, renderProgramSequence, type PoolProspect } from '@hskrg/rcg'
import { robDraftProblems } from '@hskrg/rcg/server'
import { outboundBrandRules, outboundCopyChecklist } from '@hskrg/outbound/checklist'
import { ChecklistGlanceRows, glanceMeasure, glanceSummary, type GlanceRow } from '../../components/staff/outbound/checklist-glance'
import { RcgProspectsPanel, defaultProspectFilter } from '../../components/staff/outbound/prospects-panel'
import { writerNotice } from '../../components/staff/desks/outbound-desk'
import { countProspects, prospectReadiness, toOutboundProspect, type ReadinessContext } from './outbound-prospects'
import { referralRuleProblems, referralRuleRows } from './outbound-referral-rows'
import { OUTBOUND_WRITER_BATCH_MAX, OUTBOUND_WRITER_NO_KEY, draftSequence, rcgWriterBrandBlock, writeForProspects, writerStatus, type ModelFill } from './outbound-writer'
import { referralEmailGet, referralEmailPost } from './referral-email-api'
import { nextSendWindow } from './referral-email-status'
import { SESSION_COOKIE, signSession } from './session'

const EXPERTS = ROB_PROGRAMS.find((p) => p.id === 'micro1-experts')!
const LINK = programLink(EXPERTS).url!
const ANGLE = 'Published two papers on derivatives documentation; listed on a public bar directory.'

const prospect = (over: Partial<PoolProspect> = {}): PoolProspect => ({
  id: 'p_1',
  workspaceId: 'rob-referrals',
  poolType: 'expert',
  program: 'expert',
  skillCluster: 'isda_derivatives',
  payoutTier: '3000' as PoolProspect['payoutTier'],
  status: 'sourced',
  companyName: 'Example LLP',
  companyStatus: '' as PoolProspect['companyStatus'],
  estimatedHeadcount: '',
  location: '',
  country: 'US',
  soleTrader: false,
  contactName: 'Ana Ruiz',
  contactTitle: 'Partner',
  email: 'ana@example-llp.test',
  emailVerificationStatus: 'verified',
  emailSourceUrl: 'https://example-llp.test/people/ana',
  source: 'directory',
  sourceUrl: 'https://example-llp.test/people/ana',
  sourceTag: '',
  sourceTags: '',
  outreachAngle: ANGLE,
  conspicuousPublicationSource: '',
  suppressionReason: '',
  createdAt: '2026-12-01T00:00:00.000Z',
  updatedAt: '2026-12-01T00:00:00.000Z',
  ...over,
})
const ctx = (over: Partial<ReadinessContext> = {}): ReadinessContext => ({ suppressed: new Set(), stepsByEmail: new Map(), jobLinks: [], ...over })

test('ready means a verified address, not suppressed, inside the country rules, with no steps yet; every other row says why', () => {
  assert.deepEqual(prospectReadiness(prospect(), ctx()), { state: 'ready', reason: 'Verified address, not suppressed, no steps yet.', reasonKey: 'ready', steps: 0 })
  const why = (over: Partial<PoolProspect>, c = ctx()) => {
    const r = prospectReadiness(prospect(over), c)
    return [r.state, r.reasonKey]
  }
  // What the live Pool looks like today: no address at all.
  assert.deepEqual(why({ email: null, emailVerificationStatus: 'none', contactName: '', country: '' }), ['not_ready', 'no_email'])
  assert.match(prospectReadiness(prospect({ email: null }), ctx()).reason, /No email address yet\. I add the contact .* in Pool/)
  assert.deepEqual(why({ emailVerificationStatus: 'mx_ok' }), ['not_ready', 'not_verified'])
  assert.deepEqual(why({ emailVerificationStatus: 'deduced' }), ['not_ready', 'guessed'])
  assert.deepEqual(why({ country: '' }), ['not_ready', 'no_country'])
  assert.deepEqual(why({ country: 'DE' }), ['not_ready', 'country'])
  assert.deepEqual(why({ country: 'CA' }), ['not_ready', 'country'])
  assert.deepEqual(why({ country: 'CA', conspicuousPublicationSource: 'https://example.test/contact' }), ['ready', 'ready'])
  assert.deepEqual(why({ country: 'GB', soleTrader: true }), ['not_ready', 'country'])
  assert.deepEqual(why({ status: 'suppressed' }), ['not_ready', 'suppressed'])
  assert.deepEqual(why({}, ctx({ suppressed: new Set(['ana@example-llp.test']) })), ['not_ready', 'suppressed'])
  assert.deepEqual(why({ program: 'nope', poolType: 'company' }), ['not_ready', 'unknown_program'])
  assert.deepEqual(why({}, ctx({ stepsByEmail: new Map([['ana@example-llp.test', [{ status: 'draft' }, { status: 'draft' }]]]) })), ['drafted', 'drafted'])
  assert.deepEqual(why({}, ctx({ stepsByEmail: new Map([['ana@example-llp.test', [{ status: 'sent' }, { status: 'approved' }]]]) })), ['sent', 'sent'])
  // No reason ever says "Rob" or "we": it is my desk.
  for (const over of [{ email: null }, { country: 'DE' }, { emailVerificationStatus: 'none' as const }, { status: 'suppressed' as const }]) {
    assert.doesNotMatch(prospectReadiness(prospect(over), ctx()).reason, /\bRob\b|\b[Ww]e\b|\bour\b/)
  }
})

test('the prospect row carries the outreach angle, the address state and a name even when the Pool has no person', () => {
  const row = toOutboundProspect(prospect({ contactName: '', email: null, emailVerificationStatus: 'none' }), ctx())
  assert.deepEqual([row.name, row.company, row.title, row.program, row.email, row.emailState, row.verified, row.angle], ['Example LLP', '', 'Partner', EXPERTS.label, '', 'No address', false, ANGLE])
  const rows = [prospect(), prospect({ id: 'p_2', email: null }), prospect({ id: 'p_3', email: null }), prospect({ id: 'p_4', email: 'b@x.test', country: 'DE' })].map((p) => toOutboundProspect(p, ctx()))
  const counts = countProspects(rows)
  assert.deepEqual([counts.sourced, counts.ready, counts.drafted, counts.sent, counts.notReady], [4, 1, 0, 0, 3])
  assert.deepEqual(counts.reasons, [{ key: 'no_email', label: 'No email address yet', n: 2 }, { key: 'country', label: 'Country rule', n: 1 }])
})

test('the writer prompt is built from the outreach angle and my rules, seeded with the program starter email', async () => {
  const block = rcgWriterBrandBlock({ link: LINK, angle: ANGLE, program: EXPERTS })
  assert.ok(block.includes(ANGLE))
  assert.ok(block.includes(`unchanged: ${LINK}`))
  assert.match(block, /first person singular: "I", "my"\. Never "we", "our" or "us"/)
  assert.match(block, /independent referral partner/)
  assert.match(block, /never promise income, a job, a rate or an outcome/)
  assert.match(block, /Do not add a disclosure line, a postal address or an unsubscribe link/)

  const starter = renderProgramSequence(EXPERTS, { contactName: 'Ana Ruiz', companyName: 'Example LLP', link: LINK })
  const seen: Parameters<ModelFill>[0][] = []
  const fill: ModelFill = async (input) => {
    seen.push(input)
    return { ok: true, subject: 'Your derivatives work and AI training projects', body: `Hi Ana,\n\nI read your papers on derivatives documentation. micro1 lists short projects where specialists help evaluate AI systems.\n\nThis is my referral link: ${LINK}\n\nIf this is not for you, reply and I will not write again.\n\nRob Gregory` }
  }
  const out = await draftSequence(prospect(), ctx(), 'model', { env: { OPENAI_API_KEY: 'sk-test' }, fill })
  assert.equal(seen.length, 1)
  const sent = seen[0]
  assert.equal(sent.openaiKey, 'sk-test')
  assert.equal(sent.stepIndex, 0)
  assert.equal(sent.seedSubject, starter[0].subject)
  assert.ok(starter[0].body.startsWith(sent.seedBody!))
  assert.equal(sent.seedBody!.includes(ROB_REFERRALS_DISCLOSURE), false)
  assert.ok(sent.brandBlock!.includes(ANGLE))
  assert.deepEqual([sent.prospect.firstName, sent.prospect.company, sent.prospect.title, sent.prospect.fields], ['Ana', 'Example LLP', 'Partner', { program: EXPERTS.label, field: 'isda derivatives' }])
  assert.equal(sent.kit.brandName, 'Rob Gregory')

  // The first email is the writer's, with the link kept and the disclosure put back by code; follow-ups are the starter text.
  assert.equal(out.personalised, true)
  assert.equal(out.steps.length, starter.length)
  assert.equal(out.steps[0].subject, 'Your derivatives work and AI training projects')
  assert.ok(out.steps[0].body.includes(LINK))
  assert.ok(out.steps[0].body.endsWith(ROB_REFERRALS_DISCLOSURE))
  assert.deepEqual(out.steps.slice(1), starter.slice(1).map((t) => ({ stepIndex: t.stepIndex, delayDays: t.delayDays, subject: t.subject, body: t.body })))
  assert.deepEqual(out.steps.map((s) => s.delayDays), starter.map((t) => t.delayDays))
  // Every written step passes the rules Approve runs.
  for (const s of out.steps) assert.deepEqual(robDraftProblems(s), [])
})

test('a model draft that breaks a rule, loses the link or fails is dropped for the starter email, with the reason; plural voice is repaired in code', async () => {
  const starter = renderProgramSequence(EXPERTS, { contactName: 'Ana Ruiz', companyName: 'Example LLP', link: LINK })
  const run = (fill: ModelFill) => draftSequence(prospect(), ctx(), 'model', { env: { OPENAI_API_KEY: 'sk-test' }, fill })
  const promise = await run(async () => ({ ok: true, subject: 'Guaranteed income from AI work', body: `Hi Ana,\n\nYou will earn guaranteed income.\n\n${LINK}\n\nRob` }))
  assert.equal(promise.personalised, false)
  assert.equal(promise.steps[0].body, starter[0].body)
  assert.match(promise.note, /^I kept my starter text for the first email: the writer's version broke a rule/)
  const noLink = await run(async () => ({ ok: true, subject: 'A note about micro1', body: 'Hi Ana,\n\nI thought of you for this.\n\nRob' }))
  assert.equal(noLink.personalised, false)
  assert.match(noLink.note, /dropped or changed my referral link/)
  assert.equal(noLink.steps[0].body, starter[0].body)
  const down = await run(async () => ({ ok: false, error: 'OpenAI 429' }))
  assert.equal(down.personalised, false)
  assert.match(down.note, /The writer did not answer \(OpenAI 429\), so the first email is my starter text/)
  const plural = await run(async () => ({ ok: true, subject: 'A note about micro1', body: `Hi Ana,\n\nWe read your papers and our view is that this could fit.\n\nThis is my referral link: ${LINK}\n\nRob Gregory` }))
  assert.equal(plural.personalised, true)
  assert.doesNotMatch(plural.steps[0].body, /\b(We|we|our)\b/)
  // The starter mode never calls the model, and the model mode refuses without a key.
  let called = 0
  const none = await draftSequence(prospect(), ctx(), 'starter', { env: {}, fill: async () => (called++, { ok: false, error: 'x' }) })
  assert.deepEqual([called, none.personalised, none.steps.length], [0, false, starter.length])
  await assert.rejects(draftSequence(prospect(), ctx(), 'model', { env: {} }), new RegExp(OUTBOUND_WRITER_NO_KEY.slice(0, 40)))
})

/** A stand-in rcg_staff database: Pool rows in, every statement recorded. */
function fakeDb(pool: PoolProspect[], opts: { queue?: Record<string, unknown>[]; suppressed?: string[] } = {}) {
  const writes: { sql: string; params: unknown[] }[] = []
  const queue = [...(opts.queue || [])]
  const row = (p: PoolProspect) => ({
    id: p.id, workspace_id: p.workspaceId, pool_type: p.poolType, program: p.program, skill_cluster: p.skillCluster, payout_tier: p.payoutTier, status: p.status, company_name: p.companyName, company_status: p.companyStatus,
    estimated_headcount: p.estimatedHeadcount, location: p.location, country: p.country, sole_trader: p.soleTrader, contact_name: p.contactName, contact_title: p.contactTitle, email: p.email, email_verification_status: p.emailVerificationStatus,
    email_source_url: p.emailSourceUrl, source: p.source, source_url: p.sourceUrl, source_tag: p.sourceTag, source_tags: p.sourceTags, outreach_angle: p.outreachAngle, conspicuous_publication_source: p.conspicuousPublicationSource,
    suppression_reason: p.suppressionReason, created_at: p.createdAt, updated_at: p.updatedAt,
  })
  const q = async (text: string, params: unknown[] = []) => {
    const sql = text.replace(/\s+/g, ' ').trim()
    if (/^insert into staff_referral_email_queue/i.test(sql)) {
      writes.push({ sql, params })
      const email = String(params[3])
      const stepIndex = queue.filter((x) => x.to_email === email && x.status !== 'cancelled').length
      const saved = { id: params[0], workspace_id: params[1], prospect_id: params[2], to_email: email, step_index: stepIndex, delay_days: params[4], subject: params[5], body: params[6], status: 'draft', created_by: params[7], created_at: '2026-12-03T10:00:00Z' }
      queue.push(saved)
      return { rows: [saved] }
    }
    if (/^(insert|update|delete)/i.test(sql)) {
      writes.push({ sql, params })
      return { rows: [{ id: params[1] }] }
    }
    if (sql.startsWith('select * from staff_referral_prospects')) return { rows: pool.map(row) }
    if (sql.startsWith('select email from staff_referral_suppressions')) return { rows: (opts.suppressed || []).map((email) => ({ email })) }
    if (sql.startsWith('select * from staff_referral_email_queue where workspace_id = $1 and id = $2')) return { rows: queue.filter((x) => x.id === params[1]) }
    if (sql.startsWith('select * from staff_referral_email_queue')) return { rows: queue }
    if (sql.includes('from staff_referral_suppressions where workspace_id = $1 order by')) return { rows: [] }
    if (sql.startsWith('select count(*)::int as n from staff_referral_outbound')) return { rows: [{ n: 0 }] }
    if (sql.startsWith('select max(created_at)')) return { rows: [{ t: null }] }
    return { rows: [] }
  }
  return { q: q as never, writes, queue }
}

const many = (n: number) => Array.from({ length: n }, (_, i) => prospect({ id: `p_${i + 1}`, email: `person${i + 1}@example.test`, contactName: `Person${i + 1} Test` }))

test('the writer saves DRAFT steps only: inserts into the queue with no status, approver or send column, and nothing else is written', async () => {
  const db = fakeDb([prospect(), prospect({ id: 'p_2', email: null, emailVerificationStatus: 'none' })])
  const out = await writeForProspects(db.q, {}, { mode: 'starter', createdBy: 'rob@example.com' })
  assert.deepEqual(out.outcomes.map((o) => [o.prospectId, o.ok]), [['p_1', true]])
  const steps = EXPERTS.sequence.touches.length
  assert.equal(db.writes.length, steps)
  for (const w of db.writes) {
    assert.match(w.sql, /^insert into staff_referral_email_queue \(id, workspace_id, prospect_id, to_email, step_index, delay_days, subject, body, created_by\)/)
    // The column list has no status, approver or send column: the table's default ('draft') applies.
    assert.doesNotMatch(w.sql.split(' values ')[0], /status|approved|sent_at|review_note/)
    assert.doesNotMatch(w.sql, /'approved'|'sent'|'sending'/)
    assert.deepEqual([w.params[1], w.params[2], w.params[3], w.params[7]], ['rob-referrals', 'p_1', 'ana@example-llp.test', 'rob@example.com'])
  }
  assert.deepEqual(db.queue.map((x) => [x.step_index, x.status]), Array.from({ length: steps }, (_, i) => [i, 'draft']))
  assert.equal(db.writes.some((w) => /^(update|delete)/i.test(w.sql)), false)
  // Asked for by id, a prospect that is not ready is refused with its reason and nothing is written.
  const before = db.writes.length
  const no = await writeForProspects(db.q, {}, { ids: ['p_2', 'p_1', 'p_missing'], mode: 'starter', createdBy: 'rob@example.com' })
  assert.deepEqual(no.outcomes.map((o) => o.ok), [false, false, false])
  assert.match((no.outcomes[0] as { reason: string }).reason, /No email address yet/)
  assert.match((no.outcomes[1] as { reason: string }).reason, /already written for this address/)
  assert.match((no.outcomes[2] as { reason: string }).reason, /not in my Pool/)
  assert.equal(db.writes.length, before)
})

test('a batch is bounded: at most 10 prospects a press, however many are ready, and the model is called once per prospect', async () => {
  assert.equal(OUTBOUND_WRITER_BATCH_MAX, 10)
  const db = fakeDb(many(13))
  let calls = 0
  const fill: ModelFill = async (input) => {
    calls++
    return { ok: true, subject: 'A note about AI training projects', body: `${input.seedBody}` }
  }
  const out = await writeForProspects(db.q, { OPENAI_API_KEY: 'sk-test' }, { mode: 'model', limit: 500, createdBy: 'rob@example.com' }, { fill })
  assert.equal(out.outcomes.length, 10)
  assert.equal(out.outcomes.every((o) => o.ok), true)
  assert.equal(calls, 10)
  assert.equal(out.readyLeft, 3)
  assert.equal(new Set(db.queue.map((x) => x.to_email)).size, 10)
  assert.equal(db.queue.every((x) => x.status === 'draft'), true)
  // A smaller limit is honoured; two Pool rows with one address get one sequence.
  const small = await writeForProspects(fakeDb(many(5)).q, {}, { mode: 'starter', limit: 2, createdBy: 'rob@example.com' })
  assert.equal(small.outcomes.length, 2)
  const twins = fakeDb([prospect(), prospect({ id: 'p_twin' })])
  const t = await writeForProspects(twins.q, {}, { mode: 'starter', createdBy: 'rob@example.com' })
  assert.deepEqual(t.outcomes.map((o) => o.ok), [true, false])
  assert.equal(new Set(twins.queue.map((x) => x.prospect_id)).size, 1)
})

const env = { ACCOUNT_SESSION_SECRET: 'test-secret-0123456789abcdef', RCG_STAFF_OWNERS: 'rob@example.com' }
const owner = (method: string, body?: unknown, who = 'rob@example.com') =>
  new NextRequest(new URL('/api/staff/referral-email', 'https://robertcgregory.com'), {
    method,
    headers: { cookie: `${SESSION_COOKIE}=${signSession(who, Date.now(), env)}`, 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  })

test('API: the desk load carries the prospects and the writer state; the writer is owners only and says what is missing without the key', async () => {
  const db = fakeDb([prospect(), prospect({ id: 'p_2', email: null, emailVerificationStatus: 'none', contactName: '' })])
  const got = await referralEmailGet(owner('GET'), env, db.q)
  assert.equal(got.status, 200)
  const body = (await got.json()) as { prospects: { counts: { sourced: number; ready: number; notReady: number }; rows: { id: string; state: string; angle: string }[] }; writer: { openai: boolean; missing: string; batchMax: number }; status: { nextWindow: { label: string } } }
  assert.deepEqual([body.prospects.counts.sourced, body.prospects.counts.ready, body.prospects.counts.notReady], [2, 1, 1])
  assert.deepEqual(body.prospects.rows.map((r) => [r.id, r.state]), [['p_1', 'ready'], ['p_2', 'not_ready']])
  assert.equal(body.prospects.rows[0].angle, ANGLE)
  assert.deepEqual(body.writer, { openai: false, missing: OUTBOUND_WRITER_NO_KEY, batchMax: 10 })
  assert.ok(body.status.nextWindow.label)
  assert.deepEqual(writerStatus({ OPENAI_API_KEY: 'sk-x' }), { openai: true, missing: '', batchMax: 10 })

  assert.equal((await referralEmailPost(owner('POST', { action: 'write-batch' }, 'someone@example.com'), env, db.q)).status, 403)
  const noKey = await referralEmailPost(owner('POST', { action: 'write-batch', mode: 'model' }), env, db.q)
  assert.equal(noKey.status, 503)
  assert.match(((await noKey.json()) as { error: string }).error, /^OPENAI_API_KEY is not set on this deploy/)
  assert.equal(db.writes.length, 0)
  assert.equal((await referralEmailPost(owner('POST', { action: 'write-sequence', mode: 'starter' }), env, db.q)).status, 400)
  const refused = await referralEmailPost(owner('POST', { action: 'write-sequence', mode: 'starter', prospectId: 'p_2' }), env, db.q)
  assert.equal(refused.status, 400)
  assert.match(((await refused.json()) as { error: string }).error, /No email address yet/)

  // Without the key the starter sequence still writes drafts; with it the model path runs (stand-in model).
  const starter = await referralEmailPost(owner('POST', { action: 'write-sequence', mode: 'starter', prospectId: 'p_1' }), env, db.q)
  assert.equal(starter.status, 200)
  const done = (await starter.json()) as { written: number; outcomes: { ok: boolean; steps: number; personalised: boolean }[] }
  assert.deepEqual([done.written, done.outcomes[0].steps, done.outcomes[0].personalised], [1, EXPERTS.sequence.touches.length, false])
  const db2 = fakeDb(many(3))
  const fill: ModelFill = async (input) => ({ ok: true, subject: 'A note about AI training projects', body: String(input.seedBody) })
  const batch = await referralEmailPost(owner('POST', { action: 'write-batch', mode: 'model' }), { ...env, OPENAI_API_KEY: 'sk-test' }, db2.q, new Date(), { fill })
  const b = (await batch.json()) as { written: number; skipped: number; readyLeft: number; batchMax: number }
  assert.deepEqual([b.written, b.skipped, b.readyLeft, b.batchMax], [3, 0, 0, 10])
  assert.equal(db2.queue.every((x) => x.status === 'draft'), true)
})

test('Approve is refused while the checklist is red, and goes through with a note once the step is clean', async () => {
  const red = { id: 'req_red', workspace_id: 'rob-referrals', prospect_id: 'p_1', to_email: 'ana@example-llp.test', step_index: 0, delay_days: 0, subject: 'A note about micro1', body: 'Hi Ana,\n\nWe think our projects could fit you.\n\nRob', status: 'draft' }
  const clean = { ...red, id: 'req_ok', body: `Hi Ana,\n\nI thought this might fit your work: ${LINK}\n\nRob` }
  const db = fakeDb([prospect()], { queue: [red, clean] })
  const blocked = await referralEmailPost(owner('POST', { action: 'approve-email', draftId: 'req_red', note: 'Looks fine' }), env, db.q)
  assert.equal(blocked.status, 400)
  assert.match(((await blocked.json()) as { error: string }).error, /^The checklist blocks this step until it passes\. First person singular/)
  assert.equal((await referralEmailPost(owner('POST', { action: 'approve-email', draftId: 'req_ok', note: '' }), env, db.q)).status, 400)
  assert.equal(db.writes.length, 0)
  const ok = await referralEmailPost(owner('POST', { action: 'approve-email', draftId: 'req_ok', note: 'Read it, fine to send' }), env, db.q)
  assert.equal(ok.status, 200)
  assert.equal(db.writes.length, 1)
  assert.match(db.writes[0].sql, /^update staff_referral_email_queue set status = 'approved'/)
})

test('the checklist at a glance: every row shows pass, needs fix or not checked with the measured value; an empty step shows what it will need', async () => {
  const rules = outboundBrandRules({ voice: 'i' })
  const step = { subject: 'a note', body: 'Hi Ana,\n\nWe came across your work — it is strong.\n\nRob', stepIndex: 0 }
  const rows = [...referralRuleRows(step), ...((await outboundCopyChecklist(step, rules)) as GlanceRow[])]
  const html = renderToStaticMarkup(React.createElement(ChecklistGlanceRows, { rows, empty: false }))
  assert.match(html, /data-glance-tone="red"/)
  const state = (id: string) => new RegExp(`data-glance-check="${id.replace('.', '\\.')}" data-state="([a-z_]+)"`).exec(html)?.[1]
  assert.equal(state('referral.body'), 'pass')
  assert.equal(state('referral.subject'), 'fail')
  assert.equal(state('writing.dashes'), 'fail')
  assert.equal(state('writing.first-person-singular'), 'fail')
  assert.equal(state('writing.merge-tags'), 'pass')
  assert.equal(state('writing.links'), 'pending')
  assert.match(html, /Needs fix · found 1, limit 0/)
  assert.match(html, /Needs fix · found [Ww]e, wants I, my, me/)
  assert.match(html, /Not checked yet/)
  assert.match(html, /bg-\[#b42318\]/)
  assert.match(html, /bg-\[#15803d\]/)
  const s = glanceSummary(rows)
  assert.equal(s.tone, 'red')
  const failing = rows.filter((r) => r.state === 'fail').length
  assert.ok(failing >= 3)
  assert.equal(s.line, `${failing} need a fix · ${rows.filter((r) => r.state === 'pass').length} of ${rows.filter((r) => r.state !== 'not_applicable').length} pass`)

  const good = { subject: 'A note about micro1', body: `Hi Ana,\n\nI thought this might fit your work: ${LINK}\n\nRob`, stepIndex: 0 }
  const goodRows = [...referralRuleRows(good), ...((await outboundCopyChecklist(good, rules)) as GlanceRow[])]
  assert.equal(goodRows.some((r) => r.state === 'fail'), false)
  const goodHtml = renderToStaticMarkup(React.createElement(ChecklistGlanceRows, { rows: goodRows, empty: false }))
  assert.match(goodHtml, /data-glance-tone="green"/)
  assert.match(goodHtml, /nothing needs a fix/)

  const empty = { subject: '', body: '', stepIndex: 0 }
  const emptyHtml = renderToStaticMarkup(React.createElement(ChecklistGlanceRows, { rows: [...referralRuleRows(empty), ...((await outboundCopyChecklist(empty, rules)) as GlanceRow[])], empty: true }))
  assert.match(emptyHtml, /data-glance-tone="empty"/)
  assert.match(emptyHtml, /nothing to check yet\. This is what the step will need:/)
  assert.match(emptyHtml, /Write the email body\./)
  assert.doesNotMatch(emptyHtml, /data-state="(pass|fail)"/)
  assert.equal(glanceMeasure({ measured: 3, limit: null }), '3')
  assert.equal(glanceMeasure({ measured: true, limit: null }), '')
})

test('my referral rows agree with what Approve runs (robDraftProblems)', () => {
  const cases = [
    { subject: '', body: '', stepIndex: 0 },
    { subject: 'all lowercase', body: 'Hi', stepIndex: 0 },
    { subject: '', body: 'A follow-up.', stepIndex: 2 },
    { subject: 'lower', body: 'A follow-up.', stepIndex: 1 },
    { subject: 'Guaranteed income', body: 'You will earn guaranteed income of $500 a week.', stepIndex: 0 },
    { subject: 'A note about micro1', body: `Hi Ana,\n\nI thought this might fit: ${LINK}\n\nRob`, stepIndex: 0 },
  ]
  for (const c of cases) {
    assert.deepEqual(referralRuleProblems(c), robDraftProblems(c), JSON.stringify(c))
    assert.equal(referralRuleRows(c).some((r) => r.state === 'fail'), robDraftProblems(c).length > 0, JSON.stringify(c))
  }
})

test('Prospects tab: the counts lead, not-ready rows say why with the way to fix it, and with nothing ready the writer says so', () => {
  const rows = [prospect({ contactName: '', email: null, emailVerificationStatus: 'none', country: '' }), prospect({ id: 'p_2', contactName: '', email: null, emailVerificationStatus: 'none' })].map((p) => toOutboundProspect(p, ctx()))
  const counts = countProspects(rows)
  assert.equal(defaultProspectFilter(counts), 'not_ready')
  const noop = () => {}
  const html = renderToStaticMarkup(React.createElement(RcgProspectsPanel, { data: { counts, rows, shown: 2 }, writer: writerStatus({}), busy: '', onWrite: noop, onWriteByHand: noop, onOpenSequences: noop }))
  assert.match(html, /2 sourced · <span[^>]*>0 ready<\/span> · 0 with drafts · 0 sent/)
  assert.match(html, /2 not ready: no email address yet\./)
  assert.match(html, /href="\/staff\/pool"/)
  assert.match(html, /data-writer-none/)
  assert.match(html, /No prospect is ready yet, so there is nothing for the writer to write/)
  assert.match(html, /data-writer-missing/)
  assert.ok(html.includes('Published two papers on derivatives documentation'))
  assert.match(html, /data-prospect-state="not_ready"/)
  assert.doesNotMatch(html, /data-write-one|connecting soon|\b[Ww]e\b/)

  const ready = [prospect(), prospect({ id: 'p_2', email: 'b@example.test' })].map((p) => toOutboundProspect(p, ctx()))
  const on = renderToStaticMarkup(React.createElement(RcgProspectsPanel, { data: { counts: countProspects(ready), rows: ready, shown: 2 }, writer: writerStatus({ OPENAI_API_KEY: 'k' }), busy: '', onWrite: noop, onWriteByHand: noop, onOpenSequences: noop }))
  assert.match(on, /Write emails for the next 2 ready/)
  assert.match(on, /Use my starter sequence for the next 2/)
  assert.match(on, /data-write-one="model"/)
  assert.match(on, /data-write-one="hand"/)
  assert.match(on, /\(Verified\)/)
  assert.doesNotMatch(on, /data-writer-missing|data-writer-none/)
  // Without the key the model buttons are off and say why; the starter and by-hand ones stay.
  const off = renderToStaticMarkup(React.createElement(RcgProspectsPanel, { data: { counts: countProspects(ready), rows: ready, shown: 2 }, writer: writerStatus({}), busy: '', onWrite: noop, onWriteByHand: noop, onOpenSequences: noop }))
  assert.match(off, /<button[^>]*disabled=""[^>]*data-writer-batch="model"|data-writer-batch="model"[^>]*disabled=""/)
  assert.match(off, /OPENAI_API_KEY is not set on this deploy/)
  const lost = renderToStaticMarkup(React.createElement(RcgProspectsPanel, { data: null, writer: writerStatus({}), busy: '', onWrite: noop, onWriteByHand: noop, onOpenSequences: noop }))
  assert.match(lost, /I could not read my Pool just now/)
})

test('the writer result names every prospect, and the next sending window is a weekday 9 to 5 Eastern', () => {
  const note = writerNotice([{ name: 'Ana Ruiz', ok: true, steps: 3, personalised: true, note: 'First email personalised from the outreach angle; follow-ups are my starter text.' }, { name: 'Example Co', ok: false, reason: 'No email address yet.' }], 4)
  assert.match(note, /^Wrote 3 draft steps for 1 prospect\. Nothing is approved or sent: I review each step on Sequences\./)
  assert.match(note, /- Ana Ruiz: 3 steps\. First email personalised/)
  assert.match(note, /- Skipped Example Co: No email address yet\./)
  assert.match(note, /4 ready prospects are left for the next run\./)
  // Thursday 3 Dec 2026: 10 AM ET is inside the window; 8 PM ET is not; Friday evening and Saturday point at Monday.
  assert.deepEqual(nextSendWindow(new Date('2026-12-03T15:00:00Z')).open, true)
  assert.deepEqual(nextSendWindow(new Date('2026-12-03T12:00:00Z')), { open: false, label: 'today at 9 AM Eastern' })
  assert.deepEqual(nextSendWindow(new Date('2026-12-04T01:00:00Z')), { open: false, label: 'tomorrow at 9 AM Eastern' })
  assert.deepEqual(nextSendWindow(new Date('2026-12-05T01:00:00Z')), { open: false, label: 'Monday at 9 AM Eastern' })
  assert.deepEqual(nextSendWindow(new Date('2026-12-05T18:00:00Z')), { open: false, label: 'Monday at 9 AM Eastern' })
  assert.deepEqual(nextSendWindow(new Date('2026-12-06T18:00:00Z')), { open: false, label: 'tomorrow at 9 AM Eastern' })
})

// ---- After the re-vendor from platform d482bf52 (outbound 1.4.5: more copy checks, subject rows) ----

test('the new shared copy checks show on the step (subject, sign-off, openers), and Fix the gaps never leaves a merge tag on RCG', async () => {
  const { outboundFixGaps } = await import('@hskrg/outbound/checklist')
  const { fillSenderName, mergeTagProblem, unfilledTags } = await import('./outbound-referral-rows')
  const rules = outboundBrandRules({ voice: 'i' })
  const step = { subject: 'A note about micro1', body: `Hi Ana,\n\nI thought this might fit your work: ${LINK}`, stepIndex: 0 }
  const shared = (await outboundCopyChecklist(step, rules)) as GlanceRow[]
  for (const id of ['writing.subject-length', 'writing.sign-off', 'writing.placeholder-opener', 'writing.placeholder-values', 'writing.tracking-claim', 'writing.doubled-words']) assert.ok(shared.some((r) => r.id === id), id)
  assert.equal(shared.find((r) => r.id === 'writing.sign-off')!.state, 'fail')
  const html = renderToStaticMarkup(React.createElement(ChecklistGlanceRows, { rows: [...referralRuleRows(step), ...shared], empty: false }))
  assert.match(html, /data-glance-check="writing\.subject-length" data-state="pass"/)
  assert.match(html, /data-glance-check="writing\.sign-off" data-state="fail"/)
  assert.match(html, /data-glance-check="referral\.merge-tags" data-state="pass"/)

  // The shared sign-off repair writes a merge tag. RCG's sending job fills none, so the desk and the writer put my name in.
  const fix = await outboundFixGaps(step, { brand: rules })
  assert.match(fix.changes.body || '', /\{\{sender_name\}\}/)
  const named = fillSenderName(fix.changes.body!, 'Rob Gregory')
  assert.ok(named.endsWith('Best,\nRob Gregory'))
  assert.deepEqual(unfilledTags({ subject: '', body: named }), [])
  assert.equal(((await outboundCopyChecklist({ subject: step.subject, body: named }, rules)) as GlanceRow[]).some((r) => r.state === 'fail'), false)

  // A tag that is left is red on the step and refused at Approve, whatever the shared check thinks of it.
  const tagged = { subject: 'A note', body: `Hi {{first_name}},\n\nA link: ${LINK}\n\nBest,\n{{sender_name}}`, stepIndex: 0 }
  assert.deepEqual(unfilledTags(tagged), ['{{first_name}}', '{{sender_name}}'])
  assert.equal(referralRuleRows(tagged).find((r) => r.id === 'referral.merge-tags')!.state, 'fail')
  assert.match(mergeTagProblem(tagged)!, /^Replace \{\{first_name\}\}, \{\{sender_name\}\} with the real words/)
  const db = fakeDb([prospect()], { queue: [{ id: 'req_tag', workspace_id: 'rob-referrals', prospect_id: 'p_1', to_email: 'ana@example-llp.test', step_index: 0, delay_days: 0, subject: 'A note about micro1', body: `Hi Ana,\n\nI thought this might fit: ${LINK}\n\nBest,\n{{sender_name}}`, status: 'draft' }] })
  const res = await referralEmailPost(owner('POST', { action: 'approve-email', draftId: 'req_tag', note: 'ok' }), env, db.q)
  assert.equal(res.status, 400)
  assert.match(((await res.json()) as { error: string }).error, /nothing fills a merge tag/)
  assert.equal(db.writes.length, 0)
})

test('the writer puts my name where the shared repair would leave the sender tag', async () => {
  const fill: ModelFill = async () => ({ ok: true, subject: 'Your derivatives work and AI training projects', body: `Hi Ana,\n\nI read your papers on derivatives documentation.\n\nThis is my referral link: ${LINK}\n\nIf this is not for you, reply and I will not write again.` })
  const out = await draftSequence(prospect(), ctx(), 'model', { env: { OPENAI_API_KEY: 'sk-test', ROB_REFERRALS_SENDER_NAME: 'Rob Gregory' }, fill })
  assert.doesNotMatch(out.steps.map((s) => `${s.subject}\n${s.body}`).join('\n'), /\{\{/)
  if (out.personalised) assert.match(out.steps[0].body, /Best,\nRob Gregory/)
})
