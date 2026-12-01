/**
 * PLAT-539: the By hand desk. Communities Rob posts to by hand (Reddit subreddits, Facebook groups,
 * public forums, Slack communities, LinkedIn groups) and the drafts he posts there.
 *
 * Nothing here posts. The desk gives Rob copy-ready text, an "Open the community" link and a
 * "Mark posted" button that records the live URL. Discord is never a community (Rob's standing rule).
 *
 * A community's own rules count only when Rob copied them from its rules page with the source URL
 * and the date he checked. Until then (or 90 days after the check) the conservative default
 * applies: no referral link, value first, disclosure on anything that names a program.
 */

export const COMMUNITY_KINDS = ['reddit', 'facebook_group', 'forum', 'slack', 'linkedin_group'] as const
export type CommunityKind = (typeof COMMUNITY_KINDS)[number]

export const COMMUNITY_KIND_LABEL: Record<CommunityKind, string> = {
  reddit: 'Reddit subreddit',
  facebook_group: 'Facebook group',
  forum: 'Public forum',
  slack: 'Slack community',
  linkedin_group: 'LinkedIn group',
}

/** What the community's rules say about referral links. */
export const REFERRAL_LINK_RULES = ['allowed', 'megathread_only', 'not_allowed', 'unknown'] as const
export type ReferralLinkRule = (typeof REFERRAL_LINK_RULES)[number]

export const REFERRAL_LINK_RULE_LABEL: Record<ReferralLinkRule, string> = {
  allowed: 'Referral links allowed',
  megathread_only: 'Only in the referral or side hustle megathread',
  not_allowed: 'Referral links not allowed',
  unknown: 'Not checked (conservative default: no link)',
}

/** What the community's rules say about self-promotion. */
export const SELF_PROMO_RULES = ['allowed', 'limited', 'not_allowed', 'unknown'] as const
export type SelfPromoRule = (typeof SELF_PROMO_RULES)[number]

export const SELF_PROMO_RULE_LABEL: Record<SelfPromoRule, string> = {
  allowed: 'Self-promotion allowed',
  limited: 'Limited (value first, some promotion)',
  not_allowed: 'Self-promotion not allowed (value only)',
  unknown: 'Not checked (conservative default: value first)',
}

export const COMMUNITY_STATUSES = ['active', 'skipped'] as const
export type CommunityStatus = (typeof COMMUNITY_STATUSES)[number]

export const POST_TYPES = ['post', 'comment', 'megathread_comment'] as const
export type PostType = (typeof POST_TYPES)[number]

export const POST_TYPE_LABEL: Record<PostType, string> = {
  post: 'New post',
  comment: 'Comment or reply',
  megathread_comment: 'Comment in the megathread',
}

export const DRAFT_STATUSES = ['draft', 'approved', 'posted', 'skipped'] as const
export type DraftStatus = (typeof DRAFT_STATUSES)[number]

export const DRAFT_STATUS_LABEL: Record<DraftStatus, string> = {
  draft: 'Draft',
  approved: 'Approved (ready to post)',
  posted: 'Posted by Rob',
  skipped: 'Skipped',
}

export const DRAFT_LINK_KINDS = ['', 'go', 'job_link'] as const
export type DraftLinkKind = (typeof DRAFT_LINK_KINDS)[number]

/** Rules copied longer ago than this no longer count: the conservative default applies again. */
export const RULES_FRESH_DAYS = 90
export const DEFAULT_WEEKLY_CAP = 1
export const MAX_WEEKLY_CAP = 7

export type Community = {
  id: string
  kind: CommunityKind
  name: string
  url: string
  rulesText: string
  rulesSourceUrl: string
  /** YYYY-MM-DD Rob read the rules page. */
  rulesCheckedOn: string
  referralLinks: ReferralLinkRule
  selfPromo: SelfPromoRule
  weeklyCap: number
  /** Account age and karma note (Reddit) or membership note. */
  accountNote: string
  status: CommunityStatus
  createdAt: string
  updatedAt: string
}

export type CommunityDraft = {
  id: string
  communityId: string
  postType: PostType
  title: string
  body: string
  linkKind: DraftLinkKind
  linkRef: string
  status: DraftStatus
  postedUrl: string
  postedAt: string | null
  approvedAt: string | null
  approvedBy: string
  createdAt: string
  updatedAt: string
}

const isOneOf =
  <T extends string>(list: readonly T[]) =>
  (raw: unknown): raw is T =>
    typeof raw === 'string' && (list as readonly string[]).includes(raw)

export const isCommunityKind = isOneOf(COMMUNITY_KINDS)
export const isReferralLinkRule = isOneOf(REFERRAL_LINK_RULES)
export const isSelfPromoRule = isOneOf(SELF_PROMO_RULES)
export const isCommunityStatus = isOneOf(COMMUNITY_STATUSES)
export const isPostType = isOneOf(POST_TYPES)
export const isDraftStatus = isOneOf(DRAFT_STATUSES)
export const isDraftLinkKind = isOneOf(DRAFT_LINK_KINDS)

// ---------------------------------------------------------------------------------------------
// Domains: a community lives on its platform's domain; Discord never counts.
// ---------------------------------------------------------------------------------------------

const KIND_DOMAIN: Partial<Record<CommunityKind, string>> = {
  reddit: 'reddit.com',
  facebook_group: 'facebook.com',
  linkedin_group: 'linkedin.com',
  slack: 'slack.com',
}

const DISCORD = /(^|\.)(discord\.com|discord\.gg|discordapp\.com|discord\.media)$/i

function parseHttps(raw: string): URL | null {
  try {
    const u = new URL(String(raw || '').trim())
    return u.protocol === 'https:' && !u.username && !u.password ? u : null
  } catch {
    return null
  }
}

function onDomain(host: string, domain: string): boolean {
  const h = host.toLowerCase()
  const d = domain.toLowerCase().replace(/^www\./, '')
  return h === d || h.endsWith(`.${d}`)
}

/** The domain a community's links (rules page, posted URL) must be on. */
export function communityDomain(c: Pick<Community, 'kind' | 'url'>): string | null {
  const fixed = KIND_DOMAIN[c.kind]
  if (fixed) return fixed
  const u = parseHttps(c.url)
  return u ? u.hostname.toLowerCase().replace(/^www\./, '') : null
}

/** Reddit subreddit name from the community URL (r/<name>), or null. */
export function subredditOf(url: string): string | null {
  const u = parseHttps(url)
  if (!u || !onDomain(u.hostname, 'reddit.com')) return null
  const m = /^\/r\/([A-Za-z0-9_]{2,21})(\/|$)/.exec(u.pathname)
  return m ? m[1] : null
}

/** Why a community URL is refused, or null. Rob types it from the community's own page; it is never guessed. */
export function communityUrlProblem(kind: CommunityKind, raw: string): string | null {
  const u = parseHttps(raw)
  if (!u) return 'The community link must be a full https:// address.'
  if (DISCORD.test(u.hostname)) return 'Discord is excluded from the By hand desk (Rob\'s standing rule).'
  const domain = KIND_DOMAIN[kind]
  if (domain && !onDomain(u.hostname, domain)) return `A ${COMMUNITY_KIND_LABEL[kind]} link must be on ${domain}.`
  if (kind === 'reddit' && !subredditOf(u.toString())) return 'A subreddit link looks like https://www.reddit.com/r/name/.'
  if (kind === 'slack' && u.hostname.toLowerCase() === 'slack.com') return 'Use the workspace address (https://name.slack.com).'
  return null
}

/** Why a rules source link is refused, or null. It must be on the community's own domain. */
export function rulesSourceProblem(c: Pick<Community, 'kind' | 'url'>, raw: string): string | null {
  if (!String(raw || '').trim()) return null
  const u = parseHttps(raw)
  if (!u) return 'The rules source must be a full https:// address.'
  const domain = communityDomain(c)
  if (!domain || !onDomain(u.hostname, domain)) return `The rules source must be on ${domain || "the community's domain"}.`
  return null
}

/**
 * Mark posted: the live URL must be https and on the community's domain. For a subreddit it must
 * also be in that subreddit (r/<name>/...).
 */
export function postedUrlProblem(c: Pick<Community, 'kind' | 'url'>, raw: string): string | null {
  const u = parseHttps(raw)
  if (!u) return 'Paste the live post link (a full https:// address).'
  const domain = communityDomain(c)
  if (!domain || !onDomain(u.hostname, domain)) return `The live link must be on ${domain || "the community's domain"}.`
  if (c.kind === 'reddit') {
    const sub = subredditOf(c.url)
    const got = /^\/r\/([A-Za-z0-9_]{2,21})(\/|$)/.exec(u.pathname)?.[1]
    if (!sub || !got || got.toLowerCase() !== sub.toLowerCase()) return `The live link must be a post in r/${sub || '?'}.`
  }
  return null
}

// ---------------------------------------------------------------------------------------------
// Effective rules: copied rules count only with a source and a fresh check date.
// ---------------------------------------------------------------------------------------------

export type EffectiveRules = {
  referralLinks: ReferralLinkRule
  selfPromo: SelfPromoRule
  /** True when the community's own copied rules apply; false = conservative default. */
  copied: boolean
  note: string
}

const DAY = 86_400_000

export function effectiveRules(
  c: Pick<Community, 'kind' | 'url' | 'rulesText' | 'rulesSourceUrl' | 'rulesCheckedOn' | 'referralLinks' | 'selfPromo'>,
  now = new Date(),
): EffectiveRules {
  const conservative = (note: string): EffectiveRules => ({ referralLinks: 'unknown', selfPromo: 'unknown', copied: false, note })
  if (!c.rulesText.trim() || !c.rulesSourceUrl.trim() || !c.rulesCheckedOn) {
    return conservative('Rules not copied yet (text, rules page link and date checked). Conservative default: no referral link, value first, disclosure.')
  }
  if (rulesSourceProblem(c, c.rulesSourceUrl)) return conservative('The rules source is not on the community domain. Conservative default applies.')
  const checked = Date.parse(`${c.rulesCheckedOn}T00:00:00Z`)
  if (!Number.isFinite(checked)) return conservative('The date checked is not a date. Conservative default applies.')
  if (now.getTime() - checked > RULES_FRESH_DAYS * DAY) {
    return conservative(`Rules were checked on ${c.rulesCheckedOn}, more than ${RULES_FRESH_DAYS} days ago. Re-read the rules page; until then the conservative default applies.`)
  }
  return { referralLinks: c.referralLinks, selfPromo: c.selfPromo, copied: true, note: `Rules copied from ${c.rulesSourceUrl} on ${c.rulesCheckedOn}.` }
}

/** Posted drafts for this community in the 7 days before `now`. */
export function postedThisWeek(drafts: readonly Pick<CommunityDraft, 'communityId' | 'status' | 'postedAt'>[], communityId: string, now = new Date()): number {
  const since = now.getTime() - 7 * DAY
  return drafts.filter((d) => d.communityId === communityId && d.status === 'posted' && d.postedAt && Date.parse(d.postedAt) > since).length
}
