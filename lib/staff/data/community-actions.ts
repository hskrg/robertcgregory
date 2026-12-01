/**
 * PLAT-539: By hand desk actions. Add and edit communities (with their copied rules), add and edit
 * drafts, Fix in code, Approve (only when the preflight passes), Mark posted (Rob pastes the live
 * URL after posting by hand) and Skip. One desk log line per change. Nothing here posts, sends,
 * or reads any outside site.
 */
import { listJobLinks } from '@hskrg/rcg/server'
import {
  effectiveRules,
  postedThisWeek,
  postedUrlProblem,
  type Community,
  type CommunityDraft,
} from '@/lib/community/catalog'
import { communityLinkOptions, copyReadyText, disclosureFor, type CommunityLinkContext } from '@/lib/community/links'
import { buildCommunityInput, checkCommunityDraft, fixCommunityDraft } from '@/lib/community/preflight'
import { cleanCommunityEdit, cleanDraftEdit, cleanNewCommunity } from '@/lib/community/validate'
import { recordRcgDeskEvent } from './desk-log'
import {
  COMMUNITY_MIGRATION_NOTE,
  getCommunity,
  getDraft,
  insertCommunity,
  insertDraft,
  listCommunityQueue,
  missingCommunityTables,
  postedForCommunity,
  updateCommunity,
  updateDraft,
} from './community'
import type { Query } from './query'

type Fail = { ok: false; error: string; problems?: string[] }

async function linkContext(q: Query): Promise<CommunityLinkContext & { jobLinksReady: boolean }> {
  const j = await listJobLinks(q)
  return { jobLinks: j.links, jobLinksReady: j.ready }
}

async function log(q: Query, actor: string, objectId: string, request: string, step: string, meta: Record<string, unknown> = {}) {
  await recordRcgDeskEvent(q, {
    desk: 'referrals',
    action: 'note',
    outcome: 'info',
    brand: 'Rob Referrals',
    workspaceId: 'rob-referrals',
    objectId,
    actor,
    request,
    meta: { step, ...meta },
  })
}

/** One draft as the desk shows it: the copy-ready text, its link, and the preflight result. */
export async function deskDraft(draft: CommunityDraft, community: Community, ctx: CommunityLinkContext, all: readonly CommunityDraft[], now = new Date()) {
  const input = buildCommunityInput({ community, draft, ctx, drafts: all, now })
  const check = await checkCommunityDraft(input)
  return {
    ...draft,
    copyText: copyReadyText(draft.body, input.link),
    linkHref: input.link?.href || '',
    disclosure: input.program ? disclosureFor(input.program) : '',
    preflight: { pass: check.pass, checks: check.checks, failures: check.failures },
  }
}

export async function communityView(q: Query, now = new Date()) {
  const [{ ready, communities, drafts }, ctx] = await Promise.all([listCommunityQueue(q), linkContext(q)])
  const byId = new Map(communities.map((c) => [c.id, c]))
  const out = []
  for (const d of drafts) {
    const c = byId.get(d.communityId)
    if (c) out.push(await deskDraft(d, c, ctx, drafts, now))
  }
  const deskCommunities = communities.map((c) => ({
    ...c,
    rules: effectiveRules(c, now),
    postedThisWeek: postedThisWeek(drafts, c.id, now),
  }))
  // Today's by-hand tasks: approved drafts in active communities that still have room this week.
  const today = out
    .filter((d) => d.status === 'approved')
    .filter((d) => {
      const c = deskCommunities.find((x) => x.id === d.communityId)
      return c && c.status === 'active' && c.postedThisWeek < c.weeklyCap
    })
    .map((d) => d.id)
  return { ready, jobLinksReady: ctx.jobLinksReady, linkOptions: communityLinkOptions(ctx), communities: deskCommunities, drafts: out, today }
}

// ---------------------------------------------------------------------------------------------
// Communities
// ---------------------------------------------------------------------------------------------

export async function addCommunity(q: Query, actor: string, body: Record<string, unknown>): Promise<{ ok: true; community: Community } | Fail> {
  const v = cleanNewCommunity(body)
  if (!v.ok) return v
  try {
    const c = await insertCommunity(q, v.kind, v.edit, actor)
    await log(q, actor, `rob-community:${c.id}`, `Added community for by-hand posts: ${c.name} (${c.url})`, 'community_add', { kind: c.kind })
    return { ok: true, community: c }
  } catch (err) {
    if (missingCommunityTables(err)) return { ok: false, error: COMMUNITY_MIGRATION_NOTE }
    if ((err as { code?: string }).code === '23505') return { ok: false, error: 'That community is already on the list.' }
    throw err
  }
}

export async function saveCommunity(q: Query, actor: string, body: Record<string, unknown>): Promise<{ ok: true; community: Community } | Fail> {
  const id = String(body.id || '')
  const action = String(body.action || 'save')
  try {
    const current = await getCommunity(q, id)
    if (!current) return { ok: false, error: 'That community was not found.' }
    if (action === 'skip' || action === 'restore') {
      const c = await updateCommunity(q, id, {}, { status: action === 'skip' ? 'skipped' : 'active' })
      if (!c) return { ok: false, error: 'That community was not found.' }
      await log(q, actor, `rob-community:${c.id}`, `${action === 'skip' ? 'Skipped' : 'Restored'} community: ${c.name}`, `community_${action}`)
      return { ok: true, community: c }
    }
    if (action !== 'save') return { ok: false, error: 'Unknown action.' }
    const fields = (body.fields && typeof body.fields === 'object' ? body.fields : {}) as Record<string, unknown>
    const e = cleanCommunityEdit(fields, current.kind, current)
    if (!e.ok) return e
    const c = await updateCommunity(q, id, e.edit)
    if (!c) return { ok: false, error: 'That community was not found.' }
    await log(q, actor, `rob-community:${c.id}`, `Saved community rules: ${c.name}`, 'community_save', { rulesCheckedOn: c.rulesCheckedOn })
    return { ok: true, community: c }
  } catch (err) {
    if (missingCommunityTables(err)) return { ok: false, error: COMMUNITY_MIGRATION_NOTE }
    if ((err as { code?: string }).code === '23505') return { ok: false, error: 'Another community already uses that link.' }
    throw err
  }
}

// ---------------------------------------------------------------------------------------------
// Drafts
// ---------------------------------------------------------------------------------------------

export async function addDraft(q: Query, actor: string, body: Record<string, unknown>): Promise<{ ok: true; draft: CommunityDraft } | Fail> {
  const communityId = String(body.communityId || '')
  const e = cleanDraftEdit(body)
  if (!e.ok) return e
  try {
    const c = await getCommunity(q, communityId)
    if (!c) return { ok: false, error: 'Pick a community first.' }
    if (c.status !== 'active') return { ok: false, error: 'That community is skipped. Restore it first.' }
    const d = await insertDraft(q, communityId, e.edit, actor)
    await log(q, actor, `rob-community-draft:${d.id}`, `Added a by-hand draft for ${c.name}`, 'community_draft_add')
    return { ok: true, draft: d }
  } catch (err) {
    if (missingCommunityTables(err)) return { ok: false, error: COMMUNITY_MIGRATION_NOTE }
    throw err
  }
}

export async function saveDraft(q: Query, actor: string, body: Record<string, unknown>, now = new Date()): Promise<{ ok: true; draft: CommunityDraft; review?: string[] } | Fail> {
  const id = String(body.id || '')
  const action = String(body.action || 'save')
  try {
    const current = await getDraft(q, id)
    if (!current) return { ok: false, error: 'That draft was not found.' }
    const community = await getCommunity(q, current.communityId)
    if (!community) return { ok: false, error: 'That draft has no community.' }
    const fields = (body.fields && typeof body.fields === 'object' ? body.fields : {}) as Record<string, unknown>
    const e = cleanDraftEdit(fields)
    if (!e.ok) return e
    const merged: CommunityDraft = { ...current, ...e.edit }
    const objectId = `rob-community-draft:${id}`

    if (action === 'mark_posted') {
      if (current.status !== 'approved') return { ok: false, error: 'Only an approved draft can be marked posted.' }
      const url = String(body.postedUrl || '').trim()
      const why = postedUrlProblem(community, url)
      if (why) return { ok: false, error: why }
      const d = await updateDraft(q, id, {}, { status: 'posted', posted_url: new URL(url).toString(), posted_at: now })
      if (!d) return { ok: false, error: 'That draft was not found.' }
      await log(q, actor, objectId, `Rob posted by hand in ${community.name}: ${d.postedUrl}`, 'community_posted', { communityId: community.id })
      return { ok: true, draft: d }
    }
    if (action === 'skip' || action === 'restore') {
      if (current.status === 'posted') return { ok: false, error: 'A posted draft stays posted.' }
      const d = await updateDraft(q, id, {}, { status: action === 'skip' ? 'skipped' : 'draft', approved_at: null, approved_by: '' })
      if (!d) return { ok: false, error: 'That draft was not found.' }
      await log(q, actor, objectId, `${action === 'skip' ? 'Skipped' : 'Restored'} by-hand draft for ${community.name}`, `community_draft_${action}`)
      return { ok: true, draft: d }
    }
    if (current.status === 'posted' || current.status === 'skipped') return { ok: false, error: `This draft is ${current.status}. Restore it to change it.` }

    const ctx = await linkContext(q)
    const posted = await postedForCommunity(q, community.id)
    if (action === 'approve') {
      if (community.status !== 'active') return { ok: false, error: 'That community is skipped.' }
      const check = await checkCommunityDraft(buildCommunityInput({ community, draft: merged, ctx, drafts: posted, now }))
      if (!check.pass) return { ok: false, error: 'Fix these before Approve.', problems: check.failures.map((f) => `${f.title}: ${f.reason}`) }
      const d = await updateDraft(q, id, e.edit, { status: 'approved', approved_at: now, approved_by: actor })
      if (!d) return { ok: false, error: 'That draft was not found.' }
      await log(q, actor, objectId, `Approved by-hand draft for ${community.name}`, 'community_draft_approve', { checks: check.checks })
      return { ok: true, draft: d }
    }
    if (action === 'fix') {
      const fixed = await fixCommunityDraft({ community, draft: merged, ctx, drafts: posted, now })
      const edit = { postType: fixed.draft.postType, title: fixed.draft.title, body: fixed.draft.body, linkKind: fixed.draft.linkKind, linkRef: fixed.draft.linkRef }
      const d = await updateDraft(q, id, edit, { status: 'draft', approved_at: null, approved_by: '' })
      if (!d) return { ok: false, error: 'That draft was not found.' }
      await log(q, actor, objectId, `Fix in code on by-hand draft for ${community.name}: ${fixed.record.status}`, 'community_draft_fix', {
        status: fixed.record.status,
        retries: fixed.record.attempts.length - 1,
      })
      return { ok: true, draft: d, review: fixed.record.howToPass }
    }
    if (action !== 'save') return { ok: false, error: 'Unknown action.' }
    // An edit to an approved draft sends it back to Draft: it is checked again before Rob posts.
    const d = await updateDraft(q, id, e.edit, current.status === 'approved' && Object.keys(e.edit).length ? { status: 'draft', approved_at: null, approved_by: '' } : {})
    if (!d) return { ok: false, error: 'That draft was not found.' }
    await log(q, actor, objectId, `Saved by-hand draft for ${community.name}`, 'community_draft_save')
    return { ok: true, draft: d }
  } catch (err) {
    if (missingCommunityTables(err)) return { ok: false, error: COMMUNITY_MIGRATION_NOTE }
    throw err
  }
}

