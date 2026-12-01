/**
 * PLAT-576: Roles desk actions. Save edits, Approve (the only way a role goes live), Archive,
 * Restore, and Quick add for the manual platforms. One desk log line per change. Nothing here
 * posts to social, sends mail or reads any outside site.
 */
import { listJobLinks } from '@hskrg/rcg/server'
import { type ReferralRole } from '@/lib/roles/catalog'
import { linkOptions, resolveRoleLink, type LinkContext } from '@/lib/roles/links'
import { approveProblems, cleanQuickAdd, cleanRoleEdit } from '@/lib/roles/validate'
import { recordRcgDeskEvent } from './desk-log'
import type { Query } from './query'
import { getRole, insertRole, listRoles, missingRolesTable, ROLES_MIGRATION_NOTE, updateRole } from './roles'

type Out = { ok: true; role: ReferralRole } | { ok: false; error: string; problems?: string[] }

async function linkContext(q: Query): Promise<LinkContext & { jobLinksReady: boolean }> {
  const j = await listJobLinks(q)
  return { jobLinks: j.links, jobLinksReady: j.ready }
}

async function log(q: Query, actor: string, role: ReferralRole, request: string, step: string) {
  await recordRcgDeskEvent(q, {
    desk: 'referrals',
    action: 'note',
    outcome: 'info',
    brand: 'Rob Referrals',
    workspaceId: 'rob-referrals',
    objectId: `rob-role:${role.id}`,
    actor,
    request,
    meta: { step, platform: role.platform, status: role.status },
  })
}

/** Status a role sits in when it is not live: pending_approval once its link resolves, else needs_link. */
export function waitingStatus(role: ReferralRole, ctx: LinkContext): 'pending_approval' | 'needs_link' {
  return resolveRoleLink(role, ctx) ? 'pending_approval' : 'needs_link'
}

export async function rolesView(q: Query) {
  const [{ ready, roles }, ctx] = await Promise.all([listRoles(q), linkContext(q)])
  return {
    ready,
    jobLinksReady: ctx.jobLinksReady,
    roles: roles.map((r) => ({
      ...r,
      linkOk: Boolean(resolveRoleLink(r, ctx)),
      linkOptions: linkOptions(r, ctx),
      problems: r.status === 'archived' ? [] : approveProblems(r, ctx),
    })),
  }
}

export async function saveRole(q: Query, actor: string, body: Record<string, unknown>): Promise<Out> {
  const id = String(body.id || '')
  const action = String(body.action || 'save')
  try {
    const current = await getRole(q, id)
    if (!current) return { ok: false, error: 'That role was not found.' }
    const fields = (body.fields && typeof body.fields === 'object' ? body.fields : {}) as Record<string, unknown>
    const e = cleanRoleEdit(fields)
    if (!e.ok) return e
    const ctx = await linkContext(q)
    const merged: ReferralRole = { ...current, ...e.edit } as ReferralRole
    const summaryChanged = 'summary' in e.edit && e.edit.summary !== current.summary

    if (action === 'approve') {
      const problems = approveProblems(merged, ctx)
      if (problems.length) return { ok: false, error: 'Fix these before Approve.', problems }
      const role = await updateRole(q, id, e.edit, { status: 'approved', archived_reason: '', approved_at: new Date(), approved_by: actor, source_changed: false })
      if (!role) return { ok: false, error: 'That role was not found.' }
      await log(q, actor, role, `Approved role for robertcgregory.com/roles: ${role.title}`, 'role_approve')
      return { ok: true, role }
    }
    if (action === 'archive') {
      const role = await updateRole(q, id, e.edit, { status: 'archived', archived_reason: 'rob' })
      if (!role) return { ok: false, error: 'That role was not found.' }
      await log(q, actor, role, `Archived role: ${role.title}`, 'role_archive')
      return { ok: true, role }
    }
    if (action === 'restore') {
      const role = await updateRole(q, id, e.edit, { status: waitingStatus(merged, ctx), archived_reason: '', approved_at: null, approved_by: '' })
      if (!role) return { ok: false, error: 'That role was not found.' }
      await log(q, actor, role, `Restored role to the queue: ${role.title}`, 'role_restore')
      return { ok: true, role }
    }
    if (action !== 'save') return { ok: false, error: 'Unknown action.' }
    // Nothing publishes without Approve: an edit to a live role sends it back to the queue.
    let status = current.status
    if (status === 'approved' && Object.keys(e.edit).length) status = waitingStatus(merged, ctx)
    else if (status === 'needs_link' || status === 'pending_approval') status = waitingStatus(merged, ctx)
    const role = await updateRole(q, id, e.edit, {
      status,
      ...(summaryChanged ? { source_changed: false } : {}),
      ...(status !== 'approved' && current.status === 'approved' ? { approved_at: null, approved_by: '' } : {}),
    })
    if (!role) return { ok: false, error: 'That role was not found.' }
    await log(q, actor, role, `Saved role: ${role.title}`, 'role_save')
    return { ok: true, role }
  } catch (err) {
    if (missingRolesTable(err)) return { ok: false, error: ROLES_MIGRATION_NOTE }
    throw err
  }
}

export async function quickAddRole(q: Query, actor: string, body: Record<string, unknown>): Promise<Out> {
  const v = cleanQuickAdd(body)
  if (!v.ok) return v
  try {
    const ctx = await linkContext(q)
    const draft = { platform: v.value.platform, linkKind: v.value.edit.linkKind ?? ('' as const), linkRef: v.value.edit.linkRef || '' }
    const status = resolveRoleLink(draft, ctx) ? 'pending_approval' : 'needs_link'
    const role = await insertRole(q, {
      platform: v.value.platform,
      externalId: v.value.externalId,
      title: v.value.edit.title as string,
      sourceUrl: v.value.sourceUrl,
      status,
      createdBy: actor,
      edit: v.value.edit,
    })
    await log(q, actor, role, `Added ${role.platform} role by hand: ${role.title}`, 'role_add')
    return { ok: true, role }
  } catch (err) {
    if (missingRolesTable(err)) return { ok: false, error: ROLES_MIGRATION_NOTE }
    if ((err as { code?: string }).code === '23505') return { ok: false, error: 'That job id is already in the queue for this platform.' }
    throw err
  }
}
