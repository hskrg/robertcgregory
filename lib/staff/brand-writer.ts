/**
 * The Brand kit writer on RCG Staff (PLAT-871 line 10b): the same shared generator the other
 * brands' Staff uses (@hskrg/brand-kit runBrandKitStep: three follow-up questions, then the full
 * kit), for product 'rcg'. robertcgregory.com is me personally, so the 'rcg' generator writes in
 * the first person singular and rewrites any "we / our / us" in code (@hskrg/brand-kit 1.4.4).
 *
 * The writer is off, with the reason, until both are true:
 *   - OPENAI_API_KEY is set on this deploy;
 *   - the vendored @hskrg/brand-kit knows 'rcg' (it lists it in BRAND_PRODUCTS). An older copy
 *     would write my kit with a company prompt, so it is never used for that.
 * It only writes a kit in status 'refining'. Approve stays my click, behind the kit preflight.
 */
import * as brandKit from '@hskrg/brand-kit'
import { runBrandKitStep, type BrandFollowup, type BrandKitInputs, type BrandKitStore } from '@hskrg/brand-kit'
import { RCG_WORKSPACE } from './data/query'

type Env = Record<string, string | undefined>
type Product = Parameters<typeof runBrandKitStep>[0]['product']

export const RCG_BRAND_PRODUCT = 'rcg'
export const RCG_BRAND_USER_AGENT = 'RCG-Staff-BrandKit/1.0 (+https://robertcgregory.com)'
export const RCG_BRAND_NO_KEY = 'OPENAI_API_KEY is not set on this deploy.'
export const RCG_BRAND_OLD_PACKAGE = 'The shared brand kit package on this deploy does not know RCG yet (it needs @hskrg/brand-kit 1.4.4 or later, which writes in the first person). A re-vendor turns the writer on.'
export const RCG_BRAND_WRITER_OFF = 'The writer is not on yet, so I build the kit by hand: Save draft (no AI), then fill in Fields and approve.'

export type BrandWriterStatus = { ready: boolean; missing: string[] }

/** The products the vendored generator knows. Older copies have no list, which reads as "not RCG". */
export function vendoredBrandProducts(pkg: unknown = brandKit): readonly string[] {
  const list = (pkg as { BRAND_PRODUCTS?: unknown }).BRAND_PRODUCTS
  return Array.isArray(list) ? list.map(String) : []
}

export function brandWriterStatus(env: Env, products: readonly string[] = vendoredBrandProducts()): BrandWriterStatus {
  const missing = [...(String(env.OPENAI_API_KEY || '').trim() ? [] : [RCG_BRAND_NO_KEY]), ...(products.includes(RCG_BRAND_PRODUCT) ? [] : [RCG_BRAND_OLD_PACKAGE])]
  return { ready: missing.length === 0, missing }
}

export type BrandWriterDeps = { products?: readonly string[]; fetch?: typeof fetch; run?: typeof runBrandKitStep }

/** One writer step (follow-up questions, or the full kit), always for rob-referrals. */
export async function runRcgBrandStep(
  store: BrandKitStore,
  env: Env,
  req: { phase?: unknown; kitId?: string; inputs?: BrandKitInputs; followups?: BrandFollowup[]; createdBy: string },
  deps: BrandWriterDeps = {},
): Promise<Awaited<ReturnType<typeof runBrandKitStep>>> {
  const status = brandWriterStatus(env, deps.products)
  if (!status.ready) return { ok: false, error: `${RCG_BRAND_WRITER_OFF} Missing: ${status.missing.join(' ')}`, status: 503 }
  return (deps.run || runBrandKitStep)(
    {
      store,
      ai: { openaiKey: String(env.OPENAI_API_KEY).trim(), ...(deps.fetch ? { fetch: deps.fetch } : {}) },
      product: RCG_BRAND_PRODUCT as Product,
      userAgent: RCG_BRAND_USER_AGENT,
      ...(deps.fetch ? { fetch: deps.fetch } : {}),
    },
    {
      phase: req.phase === 'followups' ? 'followups' : 'strategy',
      workspaceId: RCG_WORKSPACE,
      kitId: req.kitId || undefined,
      inputs: req.inputs,
      followups: Array.isArray(req.followups) ? req.followups.slice(0, 6) : undefined,
      createdBy: req.createdBy,
    },
  )
}
