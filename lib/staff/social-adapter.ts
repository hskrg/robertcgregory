/**
 * RCG adapter for @hskrg/social-staff (PLAT-577 R5). Every call goes to the RCG social desk API on
 * the rcg_staff role; with no database it answers "Connecting soon" and the package shows that.
 * The shared Queue has no review-note field, so its Approve records "Approved in RCG Staff" with
 * the signed-in owner as approver. Nothing here publishes.
 */
import type { SocialStaffApi } from '@hskrg/social-staff'
import { robConnectStartUrl } from '@hskrg/rcg'

type Fetcher = (input: string, init?: RequestInit) => Promise<Response>

export const RCG_QUEUE_APPROVE_NOTE = 'Approved in RCG Staff'

/**
 * The Fill result line (PLAT-631): complete drafts written, then every flagged slot by name (no
 * draft was written for it) so nothing incomplete is silent.
 */
export function rcgFillNote(r: { drafted: number; skipped: number; flagged?: string[]; warning?: string }): string {
  const flagged = r.flagged ?? []
  const other = Math.max(0, r.skipped - flagged.length)
  const lines = [
    r.drafted
      ? `Fill wrote ${r.drafted} complete draft${r.drafted === 1 ? '' : 's'}. Check each one, then Approve.`
      : 'Fill wrote no drafts.',
  ]
  if (flagged.length) {
    lines.push(`Flagged ${flagged.length} slot${flagged.length === 1 ? '' : 's'} (no draft written):`)
    lines.push(...flagged.slice(0, 6).map((f) => `- ${f}`))
    if (flagged.length > 6) lines.push(`- and ${flagged.length - 6} more on the desk log.`)
  }
  if (other) lines.push(`Skipped ${other} other slot${other === 1 ? '' : 's'} (reasons on the desk log).`)
  if (r.warning) lines.push(r.warning)
  return lines.join('\n')
}

export function rcgSocialApi(fetcher: Fetcher = (i, init) => fetch(i, init)): SocialStaffApi {
  const call = async <T>(path: string, body?: Record<string, unknown>): Promise<T> => {
    const res = await fetcher(path, {
      method: body ? 'POST' : 'GET',
      cache: 'no-store',
      credentials: 'same-origin',
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
    const data = (await res.json().catch(() => ({}))) as T & { error?: string }
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`)
    return data
  }
  const post = <T>(body: Record<string, unknown>) => call<T>('/api/staff/social', body)
  const api: SocialStaffApi = {
    load: () => call('/api/staff/social'),
    // PLAT-861: "Approve over cap" for voice on hskrg.com (the platform records Rob's approval).
    approveVoiceOverage: async (input) => {
      const out = await post<{ line?: string }>({ action: 'approveVoiceOverage', ...(input?.chars ? { chars: input.chars } : {}) })
      return { line: out.line }
    },
    saveDraft: async (input) => {
      if (!input.id) throw new Error('Write new posts on the Write tab.')
      return post<{ id: string }>({ action: 'edit', id: input.id, caption: input.caption, title: input.title, scheduledAt: input.scheduledAt })
    },
    approve: async (id, edits) => {
      if (edits) await post({ action: 'edit', id, caption: edits.caption, scheduledAt: edits.scheduledAt })
      await post({ action: 'approve', id, note: RCG_QUEUE_APPROVE_NOTE })
    },
    // PLAT-618: RCG Staff is owners only. Passing review approves with the written reason (logged).
    overridePreflight: async (id, reason) => {
      await post({ action: 'approve', id, note: RCG_QUEUE_APPROVE_NOTE, preflightOverride: reason })
    },
    // PLAT-650: Run preflight again applies the code-only fixes (title cut, LinkedIn Short to feed,
    // next open day) on the held draft; the desk reloads to show the new record.
    runPreflight: async (id) => {
      await post({ action: 'preflight', id })
    },
    cancel: async (id) => {
      await post({ action: 'cancel', id })
    },
    // RCG Fill writes held drafts for every lane (image and video) on the connected channels.
    // Sprint this month fills 4 weeks in one call. TikTok fills on hskrg.com until R6.
    fillCalendar: async (input) => {
      const r = await post<{ drafted: number; skipped: number; flagged?: string[]; warning?: string }>({
        action: 'fill',
        mode: 'mix',
        weeks: input?.sprint ? 4 : 2,
        ...(input?.channel ? { channel: input.channel } : {}),
      })
      return { drafted: r.drafted, skipped: r.skipped, note: rcgFillNote(r), done: true }
    },
    accounts: () => call('/api/staff/social?view=accounts'),
    // PLAT-871: the Library lists the files already on RCG posts. No upload or add-link here
    // (files are added on Write), so the shared screen shows the list only.
    listLibrary: () => call('/api/staff/social?view=library'),
    // PLAT-871 line 10: the Inbox. Comments are not collected for RCG yet: the list is empty and says what it needs.
    // No syncInbox or replyInbox, so the shared screen shows neither button.
    inbox: () => call('/api/staff/social/inbox'),
    // PLAT-612: status only for RCG's own Buffer login. No saveBufferConnection: the key never passes here.
    bufferMap: () => call('/api/staff/social?view=buffer'),
    // PLAT-559: Facebook, Instagram and TikTok connect in Buffer (RCG login); no direct Meta sign-in.
    // PLAT-651: LinkedIn and YouTube start on hskrg.com and come back to RCG Accounts (the same
    // link as the hskrg.com reconnect reminders, robReconnectUrl).
    connectUrl: (channel) =>
      channel === 'linkedin' || channel === 'youtube' ? robConnectStartUrl(channel) : 'https://publish.buffer.com',
  }
  // PLAT-862: Fix the gaps (code repairs + the RCG voice fix). Never saves. Assigned here so it
  // type-checks before and after the social-staff re-vendor; on an error the desk still runs the
  // code repairs in the browser.
  ;(api as SocialStaffApi & { fixGaps?: unknown }).fixGaps = (id: string, input: { post: Record<string, unknown>; only: string[] }) =>
    post<{ changes: Record<string, unknown>; applied: string[]; fixed: string[]; remaining: Array<{ id: string; title: string; reason: string; howToPass: string }> }>({
      action: 'fixGaps',
      id,
      post: input.post,
      only: input.only,
    })
  return api
}
