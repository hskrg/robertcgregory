/**
 * PLAT-576: the referral roles catalog for robertcgregory.com/find-projects and the RCG Staff Roles desk.
 * Platforms, role types, fields (domains) and statuses, as typed lists. The migration
 * (db/plat-576-referral-roles.sql) checks the same values.
 *
 * Final UGC list per Rob (11/29): SideShift, Launchpoint, Content Rewards, JoinBrands.
 * Public names are the platforms' own names. No logos anywhere.
 */

export const ROLE_TYPES = ['data_training', 'ugc'] as const
export type RoleType = (typeof ROLE_TYPES)[number]

export const ROLE_TYPE_LABEL: Record<RoleType, string> = {
  data_training: 'AI data training',
  ugc: 'UGC creator work',
}

export const ROLE_PLATFORMS = [
  'mercor',
  'micro1',
  'alignerr',
  'turing',
  'outlier',
  'sideshift',
  'launchpoint',
  'contentrewards',
  'joinbrands',
] as const
export type RolePlatform = (typeof ROLE_PLATFORMS)[number]

export type PlatformSpec = {
  label: string
  type: RoleType
  /**
   * How roles reach the queue. 'sitemap': the daily diff of the platform's public sitemap
   * (Mercor, micro1). 'manual': Rob adds them in Staff (no automated discovery).
   */
  discovery: 'sitemap' | 'manual'
}

export const PLATFORM_SPECS: Record<RolePlatform, PlatformSpec> = {
  mercor: { label: 'Mercor', type: 'data_training', discovery: 'sitemap' },
  micro1: { label: 'micro1', type: 'data_training', discovery: 'sitemap' },
  // Alignerr: public role pages only, added by hand until a public program id is confirmed (card).
  alignerr: { label: 'Alignerr', type: 'data_training', discovery: 'manual' },
  // Turing: no public feed. Rob picks roles and pastes the share link.
  turing: { label: 'Turing', type: 'data_training', discovery: 'manual' },
  outlier: { label: 'Outlier', type: 'data_training', discovery: 'manual' },
  sideshift: { label: 'SideShift', type: 'ugc', discovery: 'manual' },
  launchpoint: { label: 'Launchpoint', type: 'ugc', discovery: 'manual' },
  contentrewards: { label: 'Content Rewards', type: 'ugc', discovery: 'manual' },
  joinbrands: { label: 'JoinBrands', type: 'ugc', discovery: 'manual' },
}

/** Fields (domains). Spec list plus correction E (Accounting, Medicine, Data Science, Math, Science, Engineering). */
export const ROLE_DOMAINS = [
  'Software Engineering',
  'Business Operations',
  'Healthcare',
  'Law',
  'Finance',
  'Accounting',
  'Medicine',
  'Data Science',
  'Math',
  'Science',
  'Engineering',
  'Generalist',
] as const
export type RoleDomain = (typeof ROLE_DOMAINS)[number]

export const ROLE_STATUSES = ['needs_link', 'pending_approval', 'approved', 'archived'] as const
export type RoleStatus = (typeof ROLE_STATUSES)[number]

export const ROLE_STATUS_LABEL: Record<RoleStatus, string> = {
  needs_link: 'Needs link',
  pending_approval: 'Pending approval',
  approved: 'Live',
  archived: 'Archived',
}

/** UGC detail values (Grok research 11/29). All optional; empty means not stated. */
export const PRODUCT_HANDLING = ['', 'shipped_free', 'buy_then_reimbursed', 'none', 'varies'] as const
export type ProductHandling = (typeof PRODUCT_HANDLING)[number]

export const PRODUCT_HANDLING_LABEL: Record<Exclude<ProductHandling, ''>, string> = {
  shipped_free: 'Product shipped to you free',
  buy_then_reimbursed: 'You buy the product first and are reimbursed later',
  none: 'No product needed',
  varies: 'Product handling varies by campaign',
}

export function isRolePlatform(raw: unknown): raw is RolePlatform {
  return typeof raw === 'string' && (ROLE_PLATFORMS as readonly string[]).includes(raw)
}

export function isRoleType(raw: unknown): raw is RoleType {
  return typeof raw === 'string' && (ROLE_TYPES as readonly string[]).includes(raw)
}

export function isRoleDomain(raw: unknown): raw is RoleDomain {
  return typeof raw === 'string' && (ROLE_DOMAINS as readonly string[]).includes(raw)
}

export function isRoleStatus(raw: unknown): raw is RoleStatus {
  return typeof raw === 'string' && (ROLE_STATUSES as readonly string[]).includes(raw)
}

export function isProductHandling(raw: unknown): raw is ProductHandling {
  return typeof raw === 'string' && (PRODUCT_HANDLING as readonly string[]).includes(raw)
}

/** One referral role row (staff_referral_roles). Staff-only fields are marked. */
export type ReferralRole = {
  id: string
  type: RoleType
  platform: RolePlatform
  /** The platform's own job id (sitemap URL id or Rob's entry). Null for platform-level UGC cards. */
  externalId: string | null
  title: string
  domain: RoleDomain
  /** Official candidate pay, exactly as the public listing states it. Shown only with paySourceUrl. */
  candidatePay: string
  paySourceUrl: string
  /** Own-words public summary (2 to 4 sentences). */
  summary: string
  /** Up to 5 short public bullet points, one per line. */
  highlights: string[]
  /** The public listing URL (Staff and source link; never fetched outside the allowed sources). */
  sourceUrl: string
  /** Staff-only: the public listing description, for Rob to summarize in his own words. */
  sourceDescription: string
  /** Staff-only: the listing changed since the summary was written. */
  sourceChanged: boolean
  /** Staff-only social draft. */
  socialDraft: string
  /** How the apply link is found. Never a URL typed into the row (see lib/roles/links.ts). */
  linkKind: LinkKind
  /** The /go slug, the saved per-job link id, or the micro1 role id, by linkKind. */
  linkRef: string
  status: RoleStatus
  /** left_sitemap and closed come back if the listing returns; rob and one_time never do. */
  archivedReason: ArchivedReason
  /** UGC: official payout terms as listed, and the platform's own fee text. Never a referral bonus. */
  payoutText: string
  creatorFeeText: string
  productHandling: ProductHandling
  lastSeenAt: string | null
  approvedAt: string | null
  approvedBy: string
  createdAt: string
  updatedAt: string
}

export const ARCHIVED_REASONS = ['', 'left_sitemap', 'closed', 'rob', 'one_time'] as const
export type ArchivedReason = (typeof ARCHIVED_REASONS)[number]

export function isArchivedReason(raw: unknown): raw is ArchivedReason {
  return typeof raw === 'string' && (ARCHIVED_REASONS as readonly string[]).includes(raw)
}

export const LINK_KINDS = ['', 'go', 'job_link', 'micro1_role'] as const
export type LinkKind = (typeof LINK_KINDS)[number]

export function isLinkKind(raw: unknown): raw is LinkKind {
  return typeof raw === 'string' && (LINK_KINDS as readonly string[]).includes(raw)
}
