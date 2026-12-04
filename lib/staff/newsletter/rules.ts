/**
 * RCG's writing rules for nurture copy (PLAT-871 line 8): first person singular, because
 * robertcgregory.com is Rob personally, plus the approved brand kit's banned terms and voice
 * don'ts. One source for the Save as active gate, the send gate and the desk's visible checklist.
 */
import { newsletterBrandRules } from '@hskrg/newsletter'
import { activeBrandKit } from '../data/brand-kits'
import type { Query } from '../data/query'

export type RcgNewsletterRules = ReturnType<typeof newsletterBrandRules>
/** The rules as plain data for the desk's checklist. */
export type RcgNewsletterChecklistBrand = { bannedTerms: string[]; voice: 'i' }

type Kit = NonNullable<Parameters<typeof newsletterBrandRules>[0]['kit']>

export function rcgNewsletterRulesFrom(kit: Kit | null): RcgNewsletterRules {
  return newsletterBrandRules({ kit, voice: 'i' })
}

/** Never throws: without a database or an approved kit the rules are first person only. */
export async function rcgNewsletterRules(q: Query | null): Promise<RcgNewsletterRules> {
  const kit = q ? await activeBrandKit(q).catch(() => null) : null
  return rcgNewsletterRulesFrom((kit?.outputJson as Kit | null) ?? null)
}

export function rcgNewsletterChecklistBrand(rules: RcgNewsletterRules): RcgNewsletterChecklistBrand {
  return { bannedTerms: [...(rules.bannedTerms || [])], voice: 'i' }
}
