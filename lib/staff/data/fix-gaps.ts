/**
 * PLAT-862 phase 1b: "Fix the gaps for me" on an RCG social post (the blog's Fix gaps).
 *
 * Only the failing checks, each down its own registered ladder (@hskrg/social socialFixGaps). RCG
 * has no writer or image maker, so these are the code repairs (hashtags, emoji, trims, title cut,
 * UTM, re-slot), then the RCG voice repair in code (we/our/us to I/my/me, the same as Approve's
 * ladder step 1). Nothing here saves or publishes; the desk puts the changed fields in the form.
 *
 * Works before and after the @hskrg/social re-vendor: until the vendored package has socialFixGaps
 * the action answers 501 and the desk runs the code repairs in the browser instead.
 */
import type { SocialPreflightPost } from '@hskrg/social'
import { findFirstPersonPlural, toFirstPersonSingular } from '@hskrg/social'
import { rcgPreflightPost } from './preflight'

/** RCG's preflight rules (the same ones rcgPreflight runs), for the desk checklist and Fix the gaps. */
export const RCG_PREFLIGHT_BRAND = { timeZone: 'America/New_York', homeUrl: 'https://robertcgregory.com' } as const

export type RcgFixGapsResult = {
  changes: Record<string, unknown>
  applied: string[]
  fixed: string[]
  remaining: Array<{ id: string; title: string; reason: string; howToPass: string }>
}

type FixGapsFn = (input: {
  post: SocialPreflightPost
  brand?: Record<string, unknown> | null
  only?: readonly string[]
}) => Promise<{ changes: Record<string, unknown>; applied: string[]; fixed: string[]; remaining: RcgFixGapsResult['remaining'] }>

const str = (v: unknown) => (typeof v === 'string' ? v : undefined)

/** The form as the checks read it, on top of the stored row (what the publisher would send). */
export function rcgFixGapsPost(row: Parameters<typeof rcgPreflightPost>[0], form: Record<string, unknown>): SocialPreflightPost {
  const base = rcgPreflightPost(row)
  const title = str(form.title) ?? base.title
  return {
    ...base,
    caption: str(form.caption) ?? base.caption,
    ...(title !== undefined ? { title } : {}),
    scheduledAt: form.scheduledAt === undefined ? base.scheduledAt : str(form.scheduledAt) ?? null,
  }
}

/** RCG's voice repair in code: we/our/us to I/my/me (never a rewrite). */
export function rcgVoiceFix(post: Pick<SocialPreflightPost, 'caption' | 'title'>): { caption: string; title?: string } | null {
  const text = [post.title || '', post.caption].join('\n')
  if (!findFirstPersonPlural(text).length) return null
  return { caption: toFirstPersonSingular(post.caption), ...(post.title ? { title: toFirstPersonSingular(post.title) } : {}) }
}

export async function rcgFixGaps(
  row: Parameters<typeof rcgPreflightPost>[0],
  form: Record<string, unknown>,
  only: readonly string[],
  deps: { server?: Record<string, unknown> } = {},
): Promise<{ ok: true; result: RcgFixGapsResult } | { ok: false; status: number; error: string }> {
  const server = deps.server || ((await import('@hskrg/social/server')) as unknown as Record<string, unknown>)
  const fix = server.socialFixGaps as FixGapsFn | undefined
  if (typeof fix !== 'function') return { ok: false, status: 501, error: 'Fix the gaps on the server needs the latest @hskrg/social.' }
  const post = rcgFixGapsPost(row, form)
  const out = await fix({ post, brand: { ...RCG_PREFLIGHT_BRAND }, only: only.filter((id) => !id.startsWith('rcg.')) })
  const { aiMeta: _meta, ...changes } = out.changes as Record<string, unknown>
  const applied = [...out.applied]
  const fixed = [...out.fixed]
  const after = { caption: String(changes.caption ?? post.caption), title: (changes.title as string | undefined) ?? post.title }
  const voice = !only.length || only.includes('rcg.first-person-singular') ? rcgVoiceFix(after) : null
  if (voice) {
    changes.caption = voice.caption
    if (voice.title !== undefined) changes.title = voice.title
    applied.push('we, our and us changed to I, my and me')
    fixed.push('rcg.first-person-singular')
  }
  return { ok: true, result: { changes, applied, fixed, remaining: out.remaining } }
}
