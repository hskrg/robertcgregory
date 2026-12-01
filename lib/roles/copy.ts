/**
 * PLAT-576: public copy and copy rules for robertcgregory.com/find-projects (was /roles, PLAT-669).
 *
 * Rules (card, Rob 12/1):
 * - First person singular: I, my, me. Never we, our, us.
 * - The long disclosure once, at the top of the page (PLAT-669), and the short one next to every Apply button.
 * - No referral bonus or payout amounts anywhere. Money appears only as the official candidate
 *   pay or UGC payout terms, with the listing as the source.
 * - No income, pay, placement or interview promises, no "get hired", never say Rob is hiring.
 * - No em or en dashes. Public name Rob Gregory only (never RCG, HSKRG or Business Rocket).
 */
import { referralCopyRules } from '@hskrg/rcg'
import { PROJECT_EXPECTATIONS, REFERRAL_LINK_NOTE } from '@/lib/site/copy'
import { FIND_PROJECTS_PATH } from '@/lib/site/pages'

/** PLAT-669 copy (Rob, 12/1). `title` is the full <title>; the layout template is not added again. */
export const ROLES_PAGE = {
  path: FIND_PROJECTS_PATH,
  title: 'Find AI and UGC Projects · Rob Gregory',
  h1: 'Find projects',
  description:
    "AI data-training and UGC creator project roles I've reviewed. Projects run for weeks or months and are not long-term jobs. Some links are referral links.",
  nav: 'Find projects',
} as const

/** Once, at the top of /find-projects (card disclosure, in first person). */
export const ROLES_DISCLOSURE =
  'Disclosure: I am an independent referral partner. The apply links on this page are my referral links. If you apply through one, are accepted and complete work, I may receive a referral fee, at no cost to you. I do not work for these platforms and I am not hiring. Each platform makes its own decisions about who it accepts.'

/** Next to every Apply button. PLAT-683: the same short note as every other referral link. */
export const ROLES_CTA_DISCLOSURE = REFERRAL_LINK_NOTE

export const ROLES_INTRO =
  'These are project roles I have read through myself and chosen to share. Each one links to the platform, where you can read the full listing and apply. I write the short notes here in my own words.'

/** The shared "project roles, not long-term jobs" line (PLAT-674: one copy, lib/site/copy.ts). */
export const ROLES_EXPECTATIONS = PROJECT_EXPECTATIONS

/** PLAT-669 empty state. */
export const ROLES_EMPTY = 'No open projects right now'

/** Shown under the empty state: projects appear only after I approve them in Staff. */
export const ROLES_EMPTY_NOTE = 'I add a project here only after I have checked it, so check back soon. Meanwhile, these pages explain the work and the platforms I use.'

export const ROLES_FILTERED_EMPTY = 'No projects match those filters.'

/** PLAT-684: the card's main action. */
export const ROLES_APPLY_LABEL = 'View listing & apply'

/** PLAT-684: the pacing line on every project card. */
export const ROLES_PACING_NOTE = 'Project pacing: runs for weeks or months, hours vary, and work can start and stop.'

/** PLAT-684: filter bar submit and reset. */
export const ROLES_FILTER_SUBMIT = 'Show projects'
export const ROLES_FILTER_RESET = 'Clear filters'

/** UGC cards: pay that depends on views can be zero (Grok research 11/29). */
export const UGC_VIEWS_NOTE = 'Where pay depends on views, a post can earn nothing. Read the campaign terms first.'

const PLURAL_FIRST_PERSON = /\b(we|we're|we've|we'll|our|ours|us)\b/i
const INTERNAL_NAMES = /\b(RCG|HSKRG|Business Rocket)\b/i
const PROMISES =
  /\b(get hired|guaranteed?|guarantee|you will (earn|make|be hired|get)|job offer|placement|we are hiring|i am hiring|i'm hiring|now hiring|hiring now|top earners?|easy money|passive income|replace your (salary|income))\b/i
const BONUS = /\b(bonus|referral (fee|reward|payout|amount)|refer(rer|ral) payout|payout per referral)\b[^.\n]{0,60}(\$|€|£|\d)|(\$|€|£)\s?\d[^.\n]{0,60}\b(bonus|referral)\b/i
const MONEY = /(\$|€|£|USD\s?)\s?\d/i

/**
 * Problems with public role copy (title, summary, highlights, social draft). Empty means it passes.
 * `allowMoney` is only for the official pay fields, which still may not name a bonus.
 */
export function roleCopyProblems(text: string, opts: { allowMoney?: boolean } = {}): string[] {
  const t = String(text || '')
  if (!t.trim()) return []
  const out = new Set(referralCopyRules(t))
  if (/[–—]/.test(t)) out.add('Remove em dashes and en dashes.')
  if (PLURAL_FIRST_PERSON.test(t)) out.add('Write in first person singular (I, my), never we, our or us.')
  if (INTERNAL_NAMES.test(t)) out.add('Public copy uses Rob Gregory only, never RCG, HSKRG or Business Rocket.')
  if (PROMISES.test(t)) out.add('No hiring, pay, placement or interview promises, and never say I am hiring.')
  if (BONUS.test(t)) out.add('Never name a referral bonus or payout amount.')
  if (!opts.allowMoney && MONEY.test(t)) out.add('Money amounts go only in the official pay field, with its source.')
  return [...out]
}

/** Lines that talk about referral bonuses or payouts are removed from a copied listing description. */
export function stripReferralLines(text: string): string {
  return String(text || '')
    .split(/\r?\n/)
    .filter((line) => !/\b(refer(ral|rer)?s?\b[^.\n]{0,40}\b(bonus|reward|payout|earn)|bonus\b[^.\n]{0,40}\brefer)/i.test(line))
    .join('\n')
    .replace(/[–—]/g, ', ')
    .trim()
}
