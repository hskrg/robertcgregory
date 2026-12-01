/**
 * PLAT-576: checks on what Rob edits in Staff, and what a role needs before Approve publishes it.
 */
import {
  isLinkKind,
  isProductHandling,
  isRoleDomain,
  isRolePlatform,
  PLATFORM_SPECS,
  type ReferralRole,
} from './catalog'
import { roleCopyProblems, stripReferralLines } from './copy'
import { resolveRoleLink, type LinkContext } from './links'

/** Fields Rob may edit on a role. Everything else (status, source, sync times) is set by the desk. */
export type RoleEdit = Partial<
  Pick<
    ReferralRole,
    | 'title'
    | 'domain'
    | 'candidatePay'
    | 'paySourceUrl'
    | 'summary'
    | 'highlights'
    | 'socialDraft'
    | 'linkKind'
    | 'linkRef'
    | 'payoutText'
    | 'creatorFeeText'
    | 'productHandling'
    | 'sourceDescription'
  >
>

const LIMITS = { title: 160, summary: 900, highlight: 160, socialDraft: 1200, pay: 160, fee: 200, description: 20_000 }

const clean = (v: unknown, max: number) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max)

function httpsUrl(v: unknown): string | null {
  const s = String(v ?? '').trim()
  if (!s) return ''
  try {
    const u = new URL(s)
    return u.protocol === 'https:' && !/\s/.test(s) && s.length <= 2000 ? u.toString() : null
  } catch {
    return null
  }
}

/** Normalize an edit from the desk. Unknown keys are dropped; bad values are errors, never guessed. */
export function cleanRoleEdit(body: Record<string, unknown>): { ok: true; edit: RoleEdit } | { ok: false; error: string } {
  const edit: RoleEdit = {}
  if ('title' in body) edit.title = clean(body.title, LIMITS.title)
  if ('domain' in body) {
    if (!isRoleDomain(body.domain)) return { ok: false, error: 'Pick a field from the list.' }
    edit.domain = body.domain
  }
  if ('candidatePay' in body) edit.candidatePay = clean(body.candidatePay, LIMITS.pay)
  if ('paySourceUrl' in body) {
    const u = httpsUrl(body.paySourceUrl)
    if (u === null) return { ok: false, error: 'The pay source must be an https link to the official listing.' }
    edit.paySourceUrl = u
  }
  if ('summary' in body) edit.summary = String(body.summary ?? '').trim().slice(0, LIMITS.summary)
  if ('highlights' in body) {
    const raw = Array.isArray(body.highlights) ? body.highlights : String(body.highlights ?? '').split(/\r?\n/)
    edit.highlights = raw.map((h) => clean(h, LIMITS.highlight).replace(/^[-*•]\s*/, '')).filter(Boolean)
    if (edit.highlights.length > 5) return { ok: false, error: 'Up to 5 bullet points.' }
  }
  if ('socialDraft' in body) edit.socialDraft = String(body.socialDraft ?? '').trim().slice(0, LIMITS.socialDraft)
  if ('linkKind' in body || 'linkRef' in body) {
    if (!isLinkKind(body.linkKind)) return { ok: false, error: 'Pick a saved link.' }
    edit.linkKind = body.linkKind
    edit.linkRef = clean(body.linkRef, 120)
  }
  if ('payoutText' in body) edit.payoutText = clean(body.payoutText, LIMITS.pay)
  if ('creatorFeeText' in body) edit.creatorFeeText = clean(body.creatorFeeText, LIMITS.fee)
  if ('productHandling' in body) {
    if (!isProductHandling(body.productHandling)) return { ok: false, error: 'Pick how the product is handled.' }
    edit.productHandling = body.productHandling
  }
  if ('sourceDescription' in body) edit.sourceDescription = stripReferralLines(String(body.sourceDescription ?? '')).slice(0, LIMITS.description)
  for (const [k, v] of Object.entries(edit)) {
    if (typeof v === 'string' && /[–—]/.test(v) && k !== 'sourceDescription') return { ok: false, error: 'Remove em dashes and en dashes.' }
  }
  return { ok: true, edit }
}

/** Quick add for manual platforms (Turing, Outlier, Alignerr, UGC). */
export function cleanQuickAdd(body: Record<string, unknown>):
  | { ok: true; value: { platform: ReferralRole['platform']; externalId: string | null; sourceUrl: string; edit: RoleEdit } }
  | { ok: false; error: string } {
  if (!isRolePlatform(body.platform)) return { ok: false, error: 'Pick a platform.' }
  if (PLATFORM_SPECS[body.platform].discovery === 'sitemap') {
    return { ok: false, error: `${PLATFORM_SPECS[body.platform].label} roles come from the daily sitemap diff, not quick add.` }
  }
  const src = httpsUrl(body.sourceUrl)
  if (src === null) return { ok: false, error: 'The listing link must be https.' }
  const ext = clean(body.externalId, 120)
  if (ext && !/^[A-Za-z0-9_.:-]{1,120}$/.test(ext)) return { ok: false, error: 'The job id may use letters, numbers, dots, dashes and underscores.' }
  const e = cleanRoleEdit({ ...body, domain: body.domain ?? 'Generalist' })
  if (!e.ok) return e
  if (!e.edit.title || e.edit.title.length < 3) return { ok: false, error: 'Add the role title.' }
  return { ok: true, value: { platform: body.platform, externalId: ext || null, sourceUrl: src, edit: e.edit } }
}

/** Everything that blocks Approve. Empty means the role can go live. */
export function approveProblems(role: ReferralRole, ctx: LinkContext): string[] {
  const out: string[] = []
  if (!resolveRoleLink(role, ctx)) out.push('Pick a saved link (a /go link, a saved per-job link or the micro1 role link). Links are never typed in or guessed.')
  if (role.title.trim().length < 3) out.push('Add the role title.')
  const sentences = role.summary.split(/[.!?](\s|$)/).filter((s) => s && s.trim().length > 2).length
  if (!role.summary.trim()) out.push('Write the summary in your own words.')
  else if (sentences > 4) out.push('Keep the summary to 2 to 4 sentences.')
  if (role.highlights.length > 5) out.push('Up to 5 bullet points.')
  if (role.candidatePay && !role.paySourceUrl) out.push('Pay needs the official listing link as its source, or leave pay empty.')
  if (role.payoutText && !role.sourceUrl && !role.paySourceUrl) out.push('Payout terms need the official page as a source.')
  if (role.sourceDescription && role.summary && copiesSource(role.summary, role.sourceDescription)) {
    out.push('The summary repeats the listing word for word. Rewrite it in your own words.')
  }
  for (const [label, text, allowMoney] of [
    ['Title', role.title, false],
    ['Summary', role.summary, false],
    ['Bullets', role.highlights.join('\n'), false],
    ['Social draft', role.socialDraft, false],
    ['Pay', role.candidatePay, true],
    ['Payout terms', role.payoutText, true],
    ['Platform fee', role.creatorFeeText, true],
  ] as const) {
    for (const p of roleCopyProblems(text, { allowMoney })) out.push(`${label}: ${p}`)
  }
  return out
}

/** True when the summary shares a run of 12 or more words with the listing (copied, not summarized). */
export function copiesSource(summary: string, source: string): boolean {
  const words = (t: string) => t.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean)
  const s = words(summary)
  const src = ` ${words(source).join(' ')} `
  for (let i = 0; i + 12 <= s.length; i++) {
    if (src.includes(` ${s.slice(i, i + 12).join(' ')} `)) return true
  }
  return false
}
