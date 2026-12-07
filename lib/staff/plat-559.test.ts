/**
 * PLAT-559 (Rob 12/1): RCG Facebook and Instagram are filled here and publish through my RCG
 * Buffer login (same login as TikTok). No direct Meta connect, no by-hand card. Buffer itself is
 * reached by the hskrg.com cron (platform PLAT-559 test mocks that handoff); here Approve schedules
 * the row for it, an unlinked channel says "connect in Buffer", and Fill backs off (PLAT-652).
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { findFirstPersonPlural } from '@hskrg/social'
import { approvePost, fillDrafts, RCG_FILL_LEDGER_REQUEST } from './data/social-actions'
import { loadSocial } from './data/social'
import { accountsData, connectUrlFor } from './social-api'
import type { Query, Row } from './data/query'

type Opts = { linked?: string[]; native?: string[] }

/** In-memory rcg.* views: posts, desk events, accounts and the RCG Buffer map. */
function fakeDb(opts: Opts = {}) {
  const posts: Row[] = []
  const events: Array<{ request: string; meta: unknown; action: string; outcome: string }> = []
  const sql: string[] = []
  const fixes = new Map<string, number>()
  const post_events: Array<{ id: string; action: string; note: string }> = []
  const q = (async (text: string, params: unknown[] = []) => {
    sql.push(text)
    if (/from rcg\.buffer_connection/.test(text)) {
      return {
        rows: [{
          owner: 'rcg', organization_id: 'org-rcg', connected: true,
          channels: (opts.linked ?? []).map((channel) => ({ workspaceId: 'rob-referrals', channel, bufferChannelId: `ch-${channel}` })),
        }],
      }
    }
    if (/from rcg\.social_accounts/.test(text)) return { rows: (opts.native ?? []).map((p) => ({ provider: p, account_key: p })) }
    if (/from rcg\.desk_events/.test(text)) {
      const hit = [...events].reverse().find((e) => e.action === 'note' && e.request === params[1])
      return { rows: hit ? [{ meta: hit.meta }] : [] }
    }
    if (/insert into rcg\.desk_events/.test(text)) {
      events.push({ action: String(params[6]), outcome: String(params[7]), request: String(params[10]), meta: JSON.parse(String(params[15] || '{}')) })
      return { rows: [] }
    }
    if (/insert into rcg\.social_posts/.test(text)) {
      const [id, owner, network, account, format, caption, link, media, at, hold, ref, by, cover, credit, source] = params as string[]
      if (posts.some((p) => p.source_ref === ref)) return { rows: [] }
      posts.push({
        id, owner_scope: owner, network, account_key: account, format, caption, link_url: link, media_urls: JSON.parse(media),
        scheduled_at: at, status: 'held', hold_reason: hold, source_ref: ref, created_by: by, cover_url: cover, image_credit: credit,
        content_source: source, external_id: '', attempts: 0,
      })
      return { rows: [{ id }] }
    }
    if (/insert into rcg\.social_post_events/.test(text)) {
      post_events.push({ id: String(params[1]), action: String(params[3]), note: String(params[5]) })
      return { rows: [] }
    }
    if (/select verify from rcg\.social_posts/.test(text)) return { rows: [{ verify: { autoFix: { count: fixes.get(String(params[0])) ?? 0 } } }] }
    if (/select \* from rcg\.social_posts where id = \$1/.test(text)) return { rows: posts.filter((p) => p.id === params[0]) }
    if (/select \* from rcg\.social_posts/.test(text)) return { rows: posts }
    if (/update rcg\.social_posts set status = 'scheduled'/.test(text)) {
      const p = posts.find((r) => r.id === params[0] && r.status === 'held')
      if (!p) return { rows: [] }
      Object.assign(p, { status: 'scheduled', approved_by: params[1], review_note: params[2] })
      return { rows: [{ id: p.id }] }
    }
    return { rows: [] }
  }) as unknown as Query
  return { q, posts, events, sql, fixes, post_events }
}

const IMG = 'https://platform.hskrg.com/api/rob-media/0123456789abcdef0123456789abcdef-1080x1080-0-200000.jpg'

test('Fill drafts RCG Facebook and Instagram (image+text and video) in first person, held for review', async () => {
  const db = fakeDb({ linked: ['tiktok', 'facebook', 'instagram'] })
  const out = await fillDrafts(db.q, 'rob@robertcgregory.com', { mode: 'mix', weeks: 2 })
  assert.ok(out.drafted > 0)
  const nets = new Set(db.posts.map((p) => `${p.network}:${p.format}`))
  for (const lane of ['facebook:image', 'facebook:short', 'instagram:image', 'instagram:short']) assert.ok(nets.has(lane), lane)
  for (const p of db.posts) {
    assert.equal(p.status, 'held')
    assert.deepEqual(findFirstPersonPlural(String(p.caption)), [], String(p.caption))
    assert.doesNotMatch(String(p.caption), /[—–]|get hired|\$\s?\d/i)
    // Missing media stays in review with my how-to-pass (RCG has no image maker).
    assert.match(String(p.hold_reason), /Needs my (image|video) before Approve: I /)
  }
  // The desk shows each one in review (preflight), with how to pass.
  const desk = await loadSocial(db.q)
  const fb = desk.posts.find((p) => p.channel === 'facebook' && p.format === 'image')
  const record = (fb?.ai as { preflight?: { status: string; howToPass: string[] } } | undefined)?.preflight
  assert.ok(record)
  assert.notEqual(record?.status, 'passed')
  assert.ok((record?.howToPass.length ?? 0) > 0)
})

test('an unlinked Facebook channel shows connect in Buffer and is never planned by hand', async () => {
  const db = fakeDb({ linked: ['tiktok', 'instagram'] })
  const out = await fillDrafts(db.q, 'rob@robertcgregory.com', { mode: 'referral', weeks: 1 })
  assert.ok(!db.posts.some((p) => p.network === 'facebook'))
  assert.match(out.warning || '', /Facebook is not linked on my RCG Buffer login yet\. Connect it in Buffer \(RCG login\)/)
  assert.match(out.warning || '', /Nothing is posted by hand\./)
  await assert.rejects(fillDrafts(db.q, 'rob@robertcgregory.com', { mode: 'referral', weeks: 1, channel: 'facebook' }), /connect|Connect .* in Buffer/)
  const accounts = await accountsData(db.q, {})
  const fb = accounts.accounts.find((a) => a.channel === 'facebook')
  assert.equal(fb?.canConnect, false)
  assert.match(fb?.account?.lastError || '', /in Buffer \(RCG login\)/)
  assert.equal(accounts.accounts.find((a) => a.channel === 'instagram')?.account?.status, 'connected')
  assert.doesNotMatch(connectUrlFor('facebook'), /meta\/connect/)
})

test('Approve: unlinked shows the connect prompt; missing media is refused; an image post override waits for the 3 retries and is never a schedule', async () => {
  const db = fakeDb({ linked: ['facebook'] })
  // Two weeks: Fill starts at this week's Monday, so on a Sunday evening week 1 has no open slot left.
  await fillDrafts(db.q, 'rob@robertcgregory.com', { mode: 'referral', weeks: 2, channel: 'facebook' })
  const draft = db.posts.find((p) => p.network === 'facebook' && p.format === 'image')!
  await assert.rejects(approvePost(db.q, 'rob@robertcgregory.com', String(draft.id), 'ok'), /Add my image before approving/)
  draft.media_urls = [IMG]
  const unlinked = fakeDb({ linked: [] })
  unlinked.posts.push({ ...draft })
  await assert.rejects(approvePost(unlinked.q, 'rob@robertcgregory.com', String(draft.id), 'ok'), /Connect it in Buffer/)
  // PLAT-946 follow-up (Rob 12/6): an image or text post gets the same 3 automatic retries as a video.
  // Before them an override is refused; after them it only records the reason (no approve, no Publish
  // now): the platform run files the card first and then schedules it. Nothing here calls Buffer or Meta.
  const reason = 'Checked the image and caption myself.'
  await assert.rejects(approvePost(db.q, 'rob@robertcgregory.com', String(draft.id), 'ok', { preflightOverride: reason }), /automatic retries come first.*\(0 used so far\)/)
  db.fixes.set(String(draft.id), 2)
  await assert.rejects(approvePost(db.q, 'rob@robertcgregory.com', String(draft.id), 'ok', { preflightOverride: reason }), /\(2 used so far\)/)
  assert.equal(draft.status, 'held')
  assert.deepEqual(db.post_events.filter((e) => e.action === 'preflight_override'), [], 'nothing is recorded before the 3 retries')
  db.fixes.set(String(draft.id), 3)
  await assert.rejects(approvePost(db.q, 'rob@robertcgregory.com', String(draft.id), 'ok', { preflightOverride: reason }), /Override recorded.*card first.*never counts as a pass/)
  assert.equal(draft.status, 'held', 'an override is never an approve or a schedule from here')
  assert.equal(draft.external_id, '')
  const ov = db.post_events.filter((e) => e.action === 'preflight_override')
  assert.equal(ov.length, 1)
  assert.match(ov[0].note, /Checked the image and caption myself/)
  assert.ok(!db.post_events.some((e) => e.action === 'approved'))
})

test('Fill backs off a flagged slot (PLAT-652): a second Fill does not re-skip or re-log it', async () => {
  const db = fakeDb({ native: ['youtube'], linked: [] })
  const first = await fillDrafts(db.q, 'rob@robertcgregory.com', { mode: 'referral', weeks: 2 })
  assert.ok(first.flagged.length > 0)
  const ledgerNotes = () => db.events.filter((e) => e.request === RCG_FILL_LEDGER_REQUEST).length
  const skipEvents = () => db.events.filter((e) => e.outcome === 'skipped').length
  assert.equal(ledgerNotes(), 1)
  const before = skipEvents()
  assert.ok(before >= first.flagged.length)
  const second = await fillDrafts(db.q, 'rob@robertcgregory.com', { mode: 'referral', weeks: 2 })
  // Same slots are reported (named, not silent) but not tried or logged again, and no new ledger note.
  assert.equal(second.flagged.length, first.flagged.length)
  assert.ok(second.flagged.every((f) => /flagged on an earlier Fill/.test(f)))
  assert.equal(ledgerNotes(), 1)
  assert.equal(skipEvents() - before, 0, 'no per-slot skip is logged again')
})
