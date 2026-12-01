/**
 * PLAT-539: what Rob types on the By hand desk. Unknown keys are dropped; bad values are errors,
 * never guessed or repaired silently.
 */
import {
  communityUrlProblem,
  DEFAULT_WEEKLY_CAP,
  isCommunityKind,
  isPostType,
  isReferralLinkRule,
  isSelfPromoRule,
  MAX_WEEKLY_CAP,
  rulesSourceProblem,
  type Community,
  type CommunityDraft,
  type CommunityKind,
} from './catalog'
import { isDraftLinkKind } from './catalog'

export const COMMUNITY_LIMITS = { name: 120, url: 600, rulesText: 8000, accountNote: 500, title: 300, body: 10_000 }

const line = (v: unknown, max: number) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max)
const block = (v: unknown, max: number) =>
  String(v ?? '')
    .replace(/\r\n?/g, '\n')
    .trim()
    .slice(0, max)

export type CommunityEdit = Partial<
  Pick<Community, 'name' | 'url' | 'rulesText' | 'rulesSourceUrl' | 'rulesCheckedOn' | 'referralLinks' | 'selfPromo' | 'weeklyCap' | 'accountNote'>
>

type Bad = { ok: false; error: string }

/** A community edit, checked against its kind. `current` is the saved row (for edits). */
export function cleanCommunityEdit(body: Record<string, unknown>, kind: CommunityKind, current?: Pick<Community, 'url'>): { ok: true; edit: CommunityEdit } | Bad {
  const e: CommunityEdit = {}
  if ('name' in body) {
    e.name = line(body.name, COMMUNITY_LIMITS.name)
    if (!e.name) return { ok: false, error: 'Give the community a name.' }
  }
  if ('url' in body) {
    e.url = line(body.url, COMMUNITY_LIMITS.url)
    const why = communityUrlProblem(kind, e.url)
    if (why) return { ok: false, error: why }
  }
  const url = e.url ?? current?.url ?? ''
  if ('rulesText' in body) e.rulesText = block(body.rulesText, COMMUNITY_LIMITS.rulesText)
  if ('rulesSourceUrl' in body) {
    e.rulesSourceUrl = line(body.rulesSourceUrl, COMMUNITY_LIMITS.url)
    const why = rulesSourceProblem({ kind, url }, e.rulesSourceUrl)
    if (why) return { ok: false, error: why }
  }
  if ('rulesCheckedOn' in body) {
    const s = line(body.rulesCheckedOn, 10)
    if (s && (!/^\d{4}-\d{2}-\d{2}$/.test(s) || !Number.isFinite(Date.parse(`${s}T00:00:00Z`)))) return { ok: false, error: 'Date checked is YYYY-MM-DD.' }
    if (s && Date.parse(`${s}T00:00:00Z`) > Date.now() + 86_400_000) return { ok: false, error: 'Date checked cannot be in the future.' }
    e.rulesCheckedOn = s
  }
  if ('referralLinks' in body) {
    if (!isReferralLinkRule(body.referralLinks)) return { ok: false, error: 'Pick what the rules say about referral links.' }
    e.referralLinks = body.referralLinks
  }
  if ('selfPromo' in body) {
    if (!isSelfPromoRule(body.selfPromo)) return { ok: false, error: 'Pick what the rules say about self-promotion.' }
    e.selfPromo = body.selfPromo
  }
  if ('weeklyCap' in body) {
    const n = Number(body.weeklyCap)
    if (!Number.isInteger(n) || n < 0 || n > MAX_WEEKLY_CAP) return { ok: false, error: `Weekly cap is a whole number from 0 to ${MAX_WEEKLY_CAP}.` }
    e.weeklyCap = n
  }
  if ('accountNote' in body) e.accountNote = block(body.accountNote, COMMUNITY_LIMITS.accountNote)
  return { ok: true, edit: e }
}

/** A new community: kind, name and URL are required. Rules may come later (conservative default until then). */
export function cleanNewCommunity(body: Record<string, unknown>): { ok: true; kind: CommunityKind; edit: CommunityEdit & { name: string; url: string; weeklyCap: number } } | Bad {
  if (!isCommunityKind(body.kind)) {
    return { ok: false, error: /discord/i.test(String(body.kind || '')) ? "Discord is excluded from the By hand desk (Rob's standing rule)." : 'Pick the kind of community.' }
  }
  if (!('name' in body) || !('url' in body)) return { ok: false, error: 'Name and community link are required.' }
  const v = cleanCommunityEdit(body, body.kind)
  if (!v.ok) return v
  return { ok: true, kind: body.kind, edit: { ...v.edit, name: v.edit.name!, url: v.edit.url!, weeklyCap: v.edit.weeklyCap ?? DEFAULT_WEEKLY_CAP } }
}

export type DraftEdit = Partial<Pick<CommunityDraft, 'postType' | 'title' | 'body' | 'linkKind' | 'linkRef'>>

export function cleanDraftEdit(body: Record<string, unknown>): { ok: true; edit: DraftEdit } | Bad {
  const e: DraftEdit = {}
  if ('postType' in body) {
    if (!isPostType(body.postType)) return { ok: false, error: 'Pick post, comment or megathread comment.' }
    e.postType = body.postType
  }
  if ('title' in body) e.title = line(body.title, COMMUNITY_LIMITS.title)
  if ('body' in body) e.body = block(body.body, COMMUNITY_LIMITS.body)
  if ('linkKind' in body) {
    if (!isDraftLinkKind(body.linkKind)) return { ok: false, error: 'Links come from the /go map or saved links only.' }
    e.linkKind = body.linkKind
  }
  if ('linkRef' in body) e.linkRef = line(body.linkRef, 120)
  if (e.linkKind === '' && e.linkRef) e.linkRef = ''
  return { ok: true, edit: e }
}
