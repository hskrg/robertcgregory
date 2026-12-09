/**
 * Rob 12/6 (PLAT-927 P1): what rcgPreflight needs from outside the row, loaded once per request.
 *
 * - brand: the approved RCG kit's names, palette, topics and banned phrases through the ONE shared
 *   loader (socialPreflightBrandFromKit), so text.brand-named and image.brand-palette are measured.
 * - gatherFacts: the shared fact gatherer (gatherSocialPreflightFacts: media fetch and type, channel
 *   size and caps, palette, the video file). Run preflight and Approve measure everything; the desk
 *   load ('desk') reads the media headers and image only, with no ffmpeg pass over a video and no
 *   paid call, so a video's file checks show "not measured" there until Run preflight.
 * - keywords: the post's researched primary keyword. RCG rows have no ai_meta column, so it is a
 *   'keyword' post event (rcg.social_post_events.meta_json); the newest one per post is read back.
 * - keywordHooks: the platform's shared keyword research and opening rewrite (keywordGapFillHooks),
 *   only when OPENAI_API_KEY is set. No copy of the research lives here.
 * - brandOtherBrands (PLAT-936): the other brands' approved kits (rcg.other_brand_kits) as registry
 *   lines through the shared otherBrandProfileFromKit, so text.other-brand-line measures them. A read
 *   failure is `otherBrandsError`: Run preflight and Approve refuse on it (fail closed); the desk load
 *   only shows the checks it could measure.
 */
import { otherBrandProfileFromKit, socialPreflightBrandFromKit, type BrandKit } from '@hskrg/brand-kit'
import type { PostKeywords, SocialGeneratorHooks, SocialPreflightBrand, SocialPreflightFacts, SocialPreflightPost } from '@hskrg/social'
import { keywordGapFillHooks } from '@hskrg/social/ai'
import { gatherSocialPreflightFacts, measureVoicePace } from '@hskrg/social/server'
import { activeBrandKit, listOtherBrandKits } from './brand-kits'
import type { Query } from './query'
import { RCG_WORKSPACE } from './query'

export const RCG_KEYWORD_EVENT = 'keyword'
/** 'full': Run preflight and Approve. 'desk': the desk load (no ffmpeg over a video, no paid call). */
export type RcgMeasure = 'full' | 'desk'
const RCG_BRAND_FALLBACK = 'Robert C. Gregory'

/** Swappable for tests (the shared helpers in @hskrg/social/testing stand in for the network). */
export const rcgPreflightDeps = {
  loadKit: (q: Query) => activeBrandKit(q) as Promise<{ inputs?: unknown; outputJson?: unknown } | null>,
  /** PLAT-936: the other brands' newest approved kits. Throws on a read error (fail closed). */
  loadOtherKits: (q: Query): Promise<Array<Pick<BrandKit, 'workspaceId' | 'title' | 'inputs' | 'outputJson'>>> => listOtherBrandKits(q),
  gather: (post: SocialPreflightPost, brand: SocialPreflightBrand, mode: RcgMeasure): Promise<SocialPreflightFacts> => {
    const deadlineAt = Date.now() + 45_000
    const openaiKey = mode === 'full' ? rcgPreflightDeps.openaiKey() : ''
    return gatherSocialPreflightFacts(
      post,
      brand,
      mode === 'full'
        ? // PLAT-946: an owner upload's voice pace is read from the file (Whisper words), the same probe the platform uses.
          { deadlineAt, ...(openaiKey ? { probeVoicePace: (url: string) => measureVoicePace(url, { openaiKey, deadlineAt }) } : {}) }
        : { deadlineAt: Date.now() + 8_000, measureVideoShake: async () => null, probeVideoFile: async () => null, probeMinScene: async () => null },
    )
  },
  openaiKey: (): string => String(process.env.OPENAI_API_KEY || '').trim(),
  loadKeywords: (q: Query, postIds: readonly string[]) => loadRcgKeywords(q, postIds),
}

export type RcgPreflightContext = {
  brand: Partial<SocialPreflightBrand>
  brandName: string
  /** PLAT-936: why the other brands' kits could not be read (Run preflight and Approve refuse on it). */
  otherBrandsError?: string
  keywords: Map<string, PostKeywords>
  gatherFacts: (post: SocialPreflightPost) => Promise<SocialPreflightFacts>
  keywordHooks?: Pick<SocialGeneratorHooks, 'researchKeyword' | 'rewriteOpening'>
  saveKeywords: (postId: string, kw: PostKeywords) => Promise<void>
}

/** The kit's preflight brand fields (empty when there is no approved kit). */
export async function rcgPreflightBrand(q: Query): Promise<{ brand: Partial<SocialPreflightBrand>; brandName: string }> {
  const kit = socialPreflightBrandFromKit(await rcgPreflightDeps.loadKit(q).catch(() => null))
  const brand: Partial<SocialPreflightBrand> = {
    ...(kit.brandNames.length ? { brandNames: kit.brandNames } : {}),
    ...(kit.palette.length ? { palette: kit.palette } : {}),
    ...(kit.topics.length ? { topics: kit.topics } : {}),
    ...(kit.viewerLines.length ? { viewerLines: kit.viewerLines } : {}),
    ...(kit.viewerProblems.length ? { viewerProblems: kit.viewerProblems } : {}),
    ...(kit.viewerBenefits.length ? { viewerBenefits: kit.viewerBenefits } : {}),
    ...(kit.bannedPhrases.length ? { bannedPhrases: kit.bannedPhrases } : {}),
  } as Partial<SocialPreflightBrand>
  return { brand, brandName: kit.displayName || RCG_BRAND_FALLBACK }
}

/** A stored keyword event's meta, or null. */
export function parseRcgKeywords(meta: unknown): PostKeywords | null {
  let m: unknown = meta
  if (typeof m === 'string') {
    try {
      m = JSON.parse(m)
    } catch {
      return null
    }
  }
  const r = (m && typeof m === 'object' ? m : {}) as Record<string, unknown>
  const primary = String(r.primaryKeyword || '').trim()
  if (!primary) return null
  return {
    primaryKeyword: primary,
    secondaryKeywords: Array.isArray(r.secondaryKeywords) ? r.secondaryKeywords.map(String) : [],
    keywordSource: (r.keywordSource || 'writer') as PostKeywords['keywordSource'],
    keywordRationale: String(r.keywordRationale || ''),
  }
}

export type RcgOtherBrand = { brand: string; terms: string[]; lines: string[] }

/** PLAT-936: the other brands' registry lines (names in terms; kit pillars, angles, viewer lines in lines). */
export async function rcgOtherBrands(q: Query): Promise<{ ok: true; otherBrands: RcgOtherBrand[] } | { ok: false; error: string }> {
  try {
    const kits = await rcgPreflightDeps.loadOtherKits(q)
    const otherBrands = kits
      .filter((k) => k.workspaceId && k.workspaceId !== RCG_WORKSPACE)
      .map(otherBrandProfileFromKit)
      .map((o) => ({ brand: o.brand, terms: [...o.names], lines: [...o.lines] }))
      .filter((o) => o.brand && (o.terms.length || o.lines.length))
    return { ok: true, otherBrands }
  } catch (err) {
    const why = err instanceof Error ? err.message.slice(0, 120) : 'read error'
    return { ok: false, error: `The other brands' approved kits could not be read (${why}), so the other-brand check is not measured and this post is refused (PLAT-936, fail closed).` }
  }
}

/** The newest stored keyword per post (one query). */
export async function loadRcgKeywords(q: Query, postIds: readonly string[]): Promise<Map<string, PostKeywords>> {
  const out = new Map<string, PostKeywords>()
  if (!postIds.length) return out
  const r = await q(
    `select distinct on (post_id) post_id, meta_json
     from rcg.social_post_events
     where owner_scope = $1 and action = $2 and post_id = any($3::text[])
     order by post_id, created_at desc`,
    [RCG_WORKSPACE, RCG_KEYWORD_EVENT, [...postIds]],
  ).catch(() => ({ rows: [] as Array<Record<string, unknown>> }))
  for (const row of r.rows || []) {
    const kw = parseRcgKeywords(row.meta_json)
    if (kw) out.set(String(row.post_id), kw)
  }
  return out
}

/** Load the context for these posts. */
export async function rcgPreflightContext(q: Query, postIds: readonly string[], opts: { measure: RcgMeasure }): Promise<RcgPreflightContext> {
  const [{ brand: kitBrand, brandName }, keywords, others] = await Promise.all([rcgPreflightBrand(q), rcgPreflightDeps.loadKeywords(q, postIds), rcgOtherBrands(q)])
  const brand: Partial<SocialPreflightBrand> = others.ok && others.otherBrands.length ? ({ ...kitBrand, brandOtherBrands: others.otherBrands } as Partial<SocialPreflightBrand>) : kitBrand
  const fullBrand = { timeZone: 'America/New_York', homeUrl: 'https://robertcgregory.com', ...brand } as SocialPreflightBrand
  const key = opts.measure === 'full' ? rcgPreflightDeps.openaiKey() : ''
  return {
    brand,
    brandName,
    ...(others.ok ? {} : { otherBrandsError: others.error }),
    keywords,
    gatherFacts: (post) => rcgPreflightDeps.gather(post, fullBrand, opts.measure),
    ...(key ? { keywordHooks: keywordGapFillHooks({ openaiKey: key }, { brandName }) } : {}),
    saveKeywords: async (postId, kw) => {
      const { recordPostEvent } = await import('./social')
      await recordPostEvent(q, postId, RCG_KEYWORD_EVENT, 'preflight', `Primary keyword: ${kw.primaryKeyword}`.slice(0, 500), { ...kw })
    },
  }
}

/** The rcgPreflight options for one post from the context. */
export function rcgPreflightOptsFor(ctx: RcgPreflightContext, postId: string) {
  return {
    brand: ctx.brand,
    gatherFacts: ctx.gatherFacts,
    keywords: ctx.keywords.get(postId) || null,
    ...(ctx.keywordHooks ? { keywordHooks: ctx.keywordHooks } : {}),
    saveKeywords: (kw: PostKeywords) => ctx.saveKeywords(postId, kw),
  }
}
