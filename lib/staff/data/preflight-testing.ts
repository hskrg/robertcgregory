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

/**
 * The uploaded file as the platform measures it (ffprobe on the file): 1080x1920 with audio and video
 * the same length. RCG renders nothing, so the AF resolution and sync checks read the file.
 */
function measuredVideoFile(post: Pick<SocialPreflightPost, 'videoUrl'>): Record<string, unknown> {
  return post.videoUrl ? { videoFile: { width: 1080, height: 1920, durationSec: 40, codec: 'h264', sizeBytes: 9_000_000, videoStreamSec: 40, audioStreamSec: 40.1, hasAudio: true, tool: 'ffprobe' } } : {}
}

/** A created-at before SOCIAL_SPEC_CUTOFF: an owner upload from before the spec cutoff (PLAT-946 scopes every RCG video as an owner upload either way). */
export const LEGACY_UPLOAD_CREATED_AT = '2026-12-01T15:00:00.000Z'

/** rcgPreflight options for one fixture row: measured facts, a brand its caption names, its keyword. */
export function measuredRcgOpts(p: Pick<RobSocialPostRow, 'caption' | 'title'>) {
  return {
    brand: seoBrandFor(p.caption, String(p.title || '')),
    gatherFacts: async (post: SocialPreflightPost) => ({ ...measuredFacts(post), ...measuredVideoFile(post) }),
    keywords: testKeywordFor(p.caption) as unknown as PostKeywords,
  }
}

/** The request context (Run preflight, Approve, the desk) for a fixture row: same as measuredRcgOpts. */
export function useMeasuredRcgContext(p: Pick<RobSocialPostRow, 'id' | 'caption' | 'title'>): () => void {
  const { brandNames, palette } = seoBrandFor(p.caption, String(p.title || ''))
  rcgPreflightDeps.loadKit = async () => ({ inputs: { brandName: brandNames[0] }, outputJson: { tokens: { colors: { primary: palette[0] } } } })
  rcgPreflightDeps.gather = async (post) => ({ ...measuredFacts(post), ...measuredVideoFile(post) }) as never
  rcgPreflightDeps.openaiKey = () => ''
  rcgPreflightDeps.loadKeywords = async () => new Map([[p.id, testKeywordFor(p.caption) as unknown as PostKeywords]])
  // PLAT-936: no other brand's approved kit in these fixtures (read succeeds, empty registry).
  rcgPreflightDeps.loadOtherKits = async () => []
  return () => Object.assign(rcgPreflightDeps, original)
}
