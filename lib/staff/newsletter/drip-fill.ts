/**
 * "Write emails for me" on the RCG Nurture desk (PLAT-871 line 8): Business Rocket's
 * web/lib/newsletter-drip-fill.ts with RCG's facts. The shared writer (generateDripCopy) drafts
 * the steps from my approved brand kit; the code repairs of the copy checklist then run with my
 * rules (first person), so the draft that lands in the form is already in my voice where code can
 * do it. It fills the form only: nothing is saved and nothing is sent.
 */
import { NextResponse } from 'next/server'
import { dripBrandFromKit, dripCopyPlanForProduct, generateDripCopy, type DripCopyBrandInput, type DripCopyStepInput, type DripKitSlice } from '@hskrg/newsletter'
import { newsletterFixGaps } from '@hskrg/newsletter/checklist'
import { activeBrandKit } from '../data/brand-kits'
import type { Query } from '../data/query'
import type { NewsletterExtraAction } from '../newsletter-api'
import { rcgNewsletterRules } from './rules'

type Env = Record<string, string | undefined>
type Step = { waitDays: number; subject: string; body: string }
export type RcgDripFillResult = { ok: true; steps: Step[]; openaiConfigured: true } | { ok: false; error: string; status: number; openaiConfigured: boolean }

/** RCG's facts for the writer when the kit does not say. robertcgregory.com is Rob personally. */
export const RCG_DRIP_BASE = {
  brandName: 'Rob Gregory',
  leadMagnetTitle: 'my notes on AI training and UGC project work',
  offerName: 'the Platforms page and the Find projects board on robertcgregory.com',
  audienceFallback: 'people looking for remote AI data-training and UGC creator project work',
  corePainFallback: 'it is hard to tell which platforms are real, how screening works and what to expect before spending hours applying',
  downloadUrlHint: '{{download}}',
  ctaLinkHint: 'https://robertcgregory.com/find-projects',
} as const

export async function rcgDripBrand(q: Query | null): Promise<DripCopyBrandInput> {
  const kit = q ? await activeBrandKit(q).catch(() => null) : null
  const out = kit?.outputJson as DripKitSlice | null | undefined
  const slice: DripKitSlice | null = out ? { brandName: RCG_DRIP_BASE.brandName, positioning: out.positioning, icp: out.icp, voice: out.voice, growth: out.growth } : null
  const brand = dripBrandFromKit({ kit: slice, ...RCG_DRIP_BASE })
  return { ...brand, voiceDos: [...(brand.voiceDos || []), 'Write as Rob in the first person singular: "I", "my". Never "we" or "our".'] }
}

export async function fillRcgDrip(q: Query | null, env: Env, input: { seedSteps?: Step[]; fetch?: typeof fetch; plan?: DripCopyStepInput[] } = {}): Promise<RcgDripFillResult> {
  const key = String(env.OPENAI_API_KEY || '').trim()
  if (!key) return { ok: false, error: 'OPENAI_API_KEY is not set on this deploy, so I have to write these emails by hand. The checklist and Fix the gaps still work.', status: 503, openaiConfigured: false }
  const out = await generateDripCopy({ openaiKey: key, brand: await rcgDripBrand(q), plan: input.plan ?? dripCopyPlanForProduct('rcg'), seedSteps: input.seedSteps, ...(input.fetch ? { fetch: input.fetch } : {}) })
  if (!out.ok) return { ok: false, error: out.error, status: 502, openaiConfigured: true }
  const rules = await rcgNewsletterRules(q)
  const steps: Step[] = []
  for (const e of out.emails) {
    // Code repairs only (no hooks): dashes, first person, merge-tag fallbacks. What code cannot fix stays red on the checklist.
    const fixed = await newsletterFixGaps({ subject: e.subject, body: e.body }, { brand: rules }).catch(() => null)
    steps.push({ waitDays: e.waitDays, subject: fixed?.changes.subject ?? e.subject, body: fixed?.changes.body ?? e.body })
  }
  return { ok: true, openaiConfigured: true, steps }
}

/** The desk's fillDrip action. */
export const fillDripAction: NewsletterExtraAction = async ({ body, q, env }) => {
  const seed = Array.isArray(body.steps)
    ? body.steps.slice(0, 12).map((step) => {
        const row = (step || {}) as { subject?: unknown; body?: unknown; waitDays?: unknown }
        return { subject: String(row.subject || '').slice(0, 180), body: String(row.body || '').slice(0, 12000), waitDays: Number(row.waitDays) || 0 }
      })
    : undefined
  const filled = await fillRcgDrip(q, env, { seedSteps: seed })
  const headers = { 'Cache-Control': 'private, no-store' }
  if (!filled.ok) return NextResponse.json({ error: filled.error, openaiConfigured: filled.openaiConfigured }, { status: filled.status, headers })
  return NextResponse.json({ ok: true, steps: filled.steps, openaiConfigured: true }, { headers })
}
