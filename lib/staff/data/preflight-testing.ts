/**
 * Rob 12/6: test setup for RCG preflight, built on the shared @hskrg/social/testing helpers
 * (measuredFacts, seoBrandFor, testKeywordFor) so tests of other parts see every required fact
 * measured as a pass, a kit brand the fixture caption names, and a researched keyword.
 * Not imported by app code.
 */
import type { RobSocialPostRow } from '@hskrg/rcg'
import type { PostKeywords, SocialPreflightPost } from '@hskrg/social'
import { measuredFacts, seoBrandFor, testKeywordFor } from '@hskrg/social/testing'
import { rcgPreflightDeps } from './preflight-context'

const original = { ...rcgPreflightDeps }

/** rcgPreflight options for one fixture row: measured facts, a brand its caption names, its keyword. */
export function measuredRcgOpts(p: Pick<RobSocialPostRow, 'caption' | 'title'>) {
  return {
    brand: seoBrandFor(p.caption, String(p.title || '')),
    gatherFacts: async (post: SocialPreflightPost) => measuredFacts(post),
    keywords: testKeywordFor(p.caption) as unknown as PostKeywords,
  }
}

/** The request context (Run preflight, Approve, the desk) for a fixture row: same as measuredRcgOpts. */
export function useMeasuredRcgContext(p: Pick<RobSocialPostRow, 'id' | 'caption' | 'title'>): () => void {
  const { brandNames, palette } = seoBrandFor(p.caption, String(p.title || ''))
  rcgPreflightDeps.loadKit = async () => ({ inputs: { brandName: brandNames[0] }, outputJson: { tokens: { colors: { primary: palette[0] } } } })
  rcgPreflightDeps.gather = async (post) => measuredFacts(post) as never
  rcgPreflightDeps.openaiKey = () => ''
  rcgPreflightDeps.loadKeywords = async () => new Map([[p.id, testKeywordFor(p.caption) as unknown as PostKeywords]])
  return () => Object.assign(rcgPreflightDeps, original)
}
