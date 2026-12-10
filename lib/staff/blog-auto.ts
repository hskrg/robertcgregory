/**
 * PLAT-1102 B5: RCG's automatic Blog desk (robertcgregory.com/blog), the same flow as the other brands:
 *
 *   GET /api/cron/blog-write    a new draft from RCG's own Search Console queries (the shared writer, first person
 *                               singular), then preflight with the ladder (writer repairs, pictures, link probe), the
 *                               Gemini final QA on the exact version with one bounded rewrite, approval as system:auto
 *                               and the next open Tuesday slot. Red: one card per failing check, and the post re-runs
 *                               once the fix for its check ships (system-fix rerun).
 *   GET /api/cron/blog-release  every due slot gets a release-time re-check (preflight with a fresh link probe, and the
 *                               Gemini QA PASS on that exact version), then goes live, IndexNow (ledger, once per URL
 *                               per day), and a live verify at +10m / +1h. A failed re-check unschedules it with a card.
 *
 * Switches (fail closed): BLOG_PRODUCTION_ENABLED must be exactly "true" for anything to run (nothing read, written or
 * spent while off). BLOG_PUBLISH_PAUSED must be exactly "false" for a release; while paused only the live verify runs.
 * The first model error (401 / 429 / no key) stops every further model call in the run.
 * Rob's D3: the approval mode is 'auto' (RCG_BLOG_APPROVAL_MODE=client makes a green post wait for Staff instead).
 */
import { timingSafeEqual } from 'node:crypto'
import { NextResponse, type NextRequest } from 'next/server'
import {
  BLOG_AUTO_ACTOR,
  BLOG_PRODUCTION_OFF_LOG,
  BLOG_PUBLISH_PAUSED_LOG,
  autoApproveBlogPost,
  blogApprovalMode,
  blogFailureCards,
  blogProductionGate,
  blogPublishGate,
  blogQaPassedFor,
  blogSystemFixLink,
  rerunBlogPostsAfterFixes,
  stepBlogLiveVerify,
  type BlogFailureCard,
  type BlogQaResult,
  type BlogSystemFixLink,
  type BlogVerifyAttempt,
} from '@hskrg/blog-staff/auto'
import { nextOpenBlogSlot } from '@hskrg/blog-staff/schedule'
import { blogPreflightGate, preflightBlogPost, type BlogPostPatch, type BlogPreflightHooks, type BlogPreflightPost, type PreflightRecord } from '@hskrg/blog-staff/preflight'
import { kitApprovedFacts, seoKitFactsFromGeneration } from '@hskrg/seo/preflight'
import { pickBlogPictures, repairBlogPost, writeBlogPost, type RepairBlogInput, type WriteBlogInput, type WriteBlogResult } from '@hskrg/social/ai'
import type { BrandKitInput } from '@hskrg/social/ai'
import { pingRcgIndexNow } from '@/lib/site/indexnow'
import { activeBrandKit } from './data/brand-kits'
import {
  BlogStorageMissing,
  listDueRcgBlogPosts,
  listRcgBlogPosts,
  patchRcgBlogAuto,
  releaseRcgBlogPost,
  saveRcgBlogPost,
  setRcgBlogPostActive,
  unscheduleRcgBlogPost,
  type RcgBlogPost,
} from './data/blog'
import type { Query } from './data/query'
import { getSeoRow } from './seo/store'
import { RCG_BLOG_OFFER_URLS } from './blog-rules'
import { rcgBlogNotify, rcgBlogRegistry, rcgContextFor, rcgFacts, rcgPreflightPost } from './blog-preflight'
import { canonicalUrl } from './blog-syndication'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'private, no-store' }
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE })

export const RCG_BLOG_BRAND = 'rcg'
export const RCG_BLOG_PINGS_MIGRATION = 'db/plat-1102-rcg-blog-pings.sql'
/** At most one new automatic draft per this many days. */
export const RCG_BLOG_WRITE_EVERY_DAYS = 6.5

const VOICE = [
  'Voice: first person singular. Write I, my and me. Never write we, our or us.',
  "Keep the referral disclosure line in the opening: I'm an independent micro1/Mercor referral partner and may earn a referral bonus.",
  'Name no bonus amounts and make no income or job promises.',
].join('\n')

/** Seams for tests (writer, pictures, board, live fetch). Production values by default. */
export const rcgBlogAutoDeps = {
  write: (cfg: { openaiKey: string }, input: WriteBlogInput): Promise<WriteBlogResult> => writeBlogPost(cfg, input),
  repair: (cfg: { openaiKey: string }, input: RepairBlogInput) => repairBlogPost(cfg, input),
  pictures: (cfg: { openaiKey: string }, input: Parameters<typeof pickBlogPictures>[1]) => pickBlogPictures(cfg, input),
  fileCard: async (card: BlogFailureCard): Promise<unknown> => {
    const inTest = Boolean(process.env.NODE_TEST_CONTEXT) || process.env.NODE_ENV === 'test'
    if (inTest || !process.env.HSKRG_AGENT_API_KEY?.trim()) {
      console.warn('[blog-auto] board card not filed (no board key here):', card.marker)
      return null
    }
    const { createBoardAlertSink } = await import('@hskrg/social/server')
    const { SITE_ORIGIN } = await import('@/lib/site/pages')
    const { RCG_BOARD_BRAND, RCG_BOARD_LABEL } = await import('@/lib/ops/board-notify-init')
    const sink = createBoardAlertSink({ staffOrigin: SITE_ORIGIN })
    return sink({ brand: RCG_BOARD_BRAND, brandLabel: RCG_BOARD_LABEL, id: card.marker, source: 'blog', desk: 'Blog', severity: 'warn', title: card.title, href: `${SITE_ORIGIN}/staff/blog` })
  },
  fetch: (input: string, init?: RequestInit) => globalThis.fetch(input, init),
  ping: pingRcgIndexNow,
}

function authorized(req: NextRequest, env: Env): NextResponse | null {
  const secret = String(env.CRON_SECRET || '').trim()
  if (!secret) return json({ error: 'Not scheduled (no CRON_SECRET).' }, 503)
  const got = Buffer.from(req.headers.get('authorization') || '')
  const want = Buffer.from(`Bearer ${secret}`)
  if (got.length !== want.length || !timingSafeEqual(got, want)) return json({ error: 'Unauthorized.' }, 401)
  return null
}

// ------------------------------------------------------------------------------------------------ context

type Ctx = { env: Env; kit: BrandKitInput | null; facts: string[]; gsc: Array<{ query: string; impressions: number; page: string }> }

async function context(q: Query, env: Env): Promise<Ctx> {
  const k = await activeBrandKit(q).catch(() => null)
  const out = (k?.outputJson ?? null) as (BrandKitInput & { generation?: Parameters<typeof seoKitFactsFromGeneration>[0] }) | null
  const facts = out?.generation ? kitApprovedFacts(seoKitFactsFromGeneration(out.generation)) : []
  const row = await getSeoRow(q).catch(() => null)
  const gsc = ((row?.snapshot?.queryPages || []) as Array<{ query?: string; impressions?: number; page?: string }>).map((r) => ({ query: String(r.query || '').trim(), impressions: Number(r.impressions) || 0, page: String(r.page || '') }))
  return { env, kit: out, facts, gsc }
}

/** The next topic: RCG's own Search Console query with the most impressions that no post covers yet. Null: none. */
export function nextRcgBlogTopic(gsc: Ctx['gsc'], posts: readonly RcgBlogPost[]): string | null {
  const taken = posts.flatMap((p) => [p.title, p.targetQuery || '']).map((t) => t.toLowerCase())
  const seen = new Set<string>()
  const pick = [...gsc]
    .filter((r) => r.query.split(/\s+/).length >= 3 && r.query.length <= 60 && r.impressions >= 10)
    .sort((a, b) => b.impressions - a.impressions)
    .find((r) => {
      const k = r.query.toLowerCase()
      if (seen.has(k)) return false
      seen.add(k)
      return !taken.some((t) => t.includes(k))
    })
  return pick ? pick.query : null
}

function hooks(ctx: Ctx, all: RcgBlogPost[]): BlogPreflightHooks {
  const cfg = { openaiKey: String(ctx.env.OPENAI_API_KEY || '') }
  const related = all.filter((p) => p.live && p.slug).slice(0, 12).map((p) => canonicalUrl(p.slug))
  return {
    repair: async (req): Promise<BlogPostPatch | null> => {
      if (!ctx.kit) return null
      const out = await rcgBlogAutoDeps
        .repair(cfg, {
          brandName: 'Rob Gregory',
          kit: ctx.kit,
          targetQuery: req.post.targetQuery || req.post.title,
          offerUrls: RCG_BLOG_OFFER_URLS,
          relatedBlogUrls: related,
          directionBlock: VOICE,
          facts: ctx.facts.join('\n'),
          current: { title: req.post.title, seoDescription: req.post.seoDescription, excerpt: req.post.excerpt, secondaryKeywords: req.post.secondaryKeywords, bodyMarkdown: req.post.bodyMarkdown },
          problems: req.problems,
        })
        .catch(() => null)
      if (!out || !out.ok) return null
      return { title: out.draft.title || req.post.title, excerpt: out.draft.excerpt || req.post.excerpt, seoDescription: out.draft.seoDescription || req.post.seoDescription, secondaryKeywords: out.secondaryKeywords || req.post.secondaryKeywords, bodyMarkdown: out.markdown }
    },
    pictures: async (req): Promise<BlogPostPatch | null> => {
      const query = req.post.targetQuery || req.post.title
      const used = [...String(req.post.bodyMarkdown).matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)].map((m) => m[1]).concat(req.post.featuredImage ? [req.post.featuredImage] : [])
      const picks = await rcgBlogAutoDeps.pictures(cfg, { query, count: req.mode === 'hero' ? 1 : 2, exclude: used, domain: 'robertcgregory.com', pages: [], unsplashKey: ctx.env.UNSPLASH_ACCESS_KEY } as never).catch(() => [])
      if (!picks.length) return null
      if (req.mode === 'hero') return { featuredImage: picks[0].url, featuredImageAlt: picks[0].alt || query }
      // Inline pictures go after the first two sections (the same places the shared top-up uses).
      const blocks = req.post.bodyMarkdown.split(/\n{2,}/)
      const h2 = blocks.map((b, i) => (/^##(?!#)\s/.test(b) ? i : -1)).filter((i) => i >= 0)
      picks.forEach((p, n) => {
        const at = h2[n + 1] ?? blocks.length - 1
        blocks.splice(at, 0, `![${(p.alt || query).replace(/[[\]]/g, '')}](${p.url})`)
        for (let k = n + 1; k < h2.length; k++) h2[k] += 1
      })
      return { bodyMarkdown: blocks.join('\n\n') }
    },
    facts: (post) => rcgFacts(post.bodyMarkdown).then((f) => f || {}),
  }
}

async function card(cards: BlogFailureCard[]): Promise<number> {
  let n = 0
  for (const c of cards) if ((await rcgBlogAutoDeps.fileCard(c).catch(() => null)) !== false) n++
  return n
}

// ---------------------------------------------------------------------------------------------- approve

export type RcgBlogApproveOutcome = { id: string; outcome: string; stopped?: boolean; cards?: number }

/** Preflight with the ladder, then the Gemini QA and system:auto; red posts get their cards and a system-fix link. */
export async function approveRcgBlogPost(q: Query, ctx: Ctx, post: RcgBlogPost, all: RcgBlogPost[]): Promise<RcgBlogApproveOutcome> {
  const h = hooks(ctx, all)
  const pf = await preflightBlogPost({
    post: rcgPreflightPost(post),
    stage: 'approve',
    context: rcgContextFor(post, all),
    facts: await rcgFacts(post.bodyMarkdown),
    registry: rcgBlogRegistry(),
    hooks: h,
  })
  const saveCopy = async (p: BlogPreflightPost, record: PreflightRecord) =>
    (
      await saveRcgBlogPost(q, BLOG_AUTO_ACTOR, {
        id: post.id,
        slug: post.slug,
        title: p.title,
        date: post.date,
        category: post.category,
        excerpt: p.excerpt,
        minutes: post.minutes,
        bodyMarkdown: p.bodyMarkdown,
        active: false,
        scheduledAt: null,
        targetQuery: p.targetQuery,
        secondaryKeywords: p.secondaryKeywords,
        seoDescription: p.seoDescription,
        featuredImage: p.featuredImage,
        featuredImageAlt: p.featuredImageAlt,
        preflightRecord: record as unknown as Record<string, unknown>,
      })
    ).post
  let saved = await saveCopy(pf.post, pf.record)
  const red = async (record: PreflightRecord | null, qa: BlogQaResult | null, why: string, state = 'needs_review') => {
    const cards = blogFailureCards({ brand: RCG_BLOG_BRAND, post: saved, record, qa, url: canonicalUrl(saved.slug) })
    const n = await card(cards)
    const link: BlogSystemFixLink | null = record && record.status !== 'passed' ? blogSystemFixLink({ brand: RCG_BLOG_BRAND, post: rcgPreflightPost(saved), record }) : null
    const prev = (post.auto?.systemFix as BlogSystemFixLink | undefined) || null
    await patchRcgBlogAuto(q, saved.id, { state, reason: why.slice(0, 400), at: new Date().toISOString(), ...(qa ? { qa } : {}), ...(link ? { systemFix: { ...link, reruns: prev?.reruns || [] } } : {}), cards: cards.map((c) => c.marker) })
    return n
  }
  if (pf.record.status !== 'passed') return { id: post.id, outcome: 'needs_review', cards: await red(pf.record, null, 'preflight still red after the automatic fixes') }
  const auto = await autoApproveBlogPost({
    post: rcgPreflightPost(saved),
    record: pf.record,
    brand: { name: 'Rob Gregory', facts: ctx.facts },
    hooks: h,
    context: rcgContextFor(saved, all),
    registry: rcgBlogRegistry(),
    approvalMode: blogApprovalMode(ctx.env.RCG_BLOG_APPROVAL_MODE),
    env: ctx.env,
  })
  if (auto.status === 'paused') return { id: post.id, outcome: 'paused' }
  if (auto.status === 'stopped') {
    await patchRcgBlogAuto(q, saved.id, { state: 'stopped', reason: auto.reason.slice(0, 400), qa: auto.qa, at: new Date().toISOString() })
    return { id: post.id, outcome: 'stopped', stopped: true }
  }
  if ((auto.status === 'approved' || auto.status === 'needs_review' || auto.status === 'awaiting_client') && auto.rewrote && auto.record) saved = await saveCopy(auto.post, auto.record)
  if (auto.status === 'needs_review') return { id: post.id, outcome: 'needs_review', cards: await red(auto.record, auto.qa, auto.reason) }
  if (auto.status === 'awaiting_client') {
    await patchRcgBlogAuto(q, saved.id, { state: 'awaiting_client', qa: auto.qa, at: new Date().toISOString() })
    return { id: post.id, outcome: 'awaiting_client' }
  }
  // Approved by system:auto: the next open Tuesday slot (never the same week as another post).
  const fresh = await listRcgBlogPosts(q)
  const slot = nextOpenBlogSlot(fresh.filter((p) => p.id !== saved.id).map((p) => ({ id: p.id, date: p.date, active: p.live, scheduledAt: p.scheduledAt })), { now: new Date() })
  const scheduled = slot ? await setRcgBlogPostActive(q, BLOG_AUTO_ACTOR, saved.id, true, { scheduledAt: slot.iso }) : null
  await patchRcgBlogAuto(q, saved.id, { state: 'approved', by: BLOG_AUTO_ACTOR, at: new Date().toISOString(), qa: auto.qa, systemFix: null })
  return { id: post.id, outcome: scheduled?.post.scheduledAt ? `approved: scheduled ${scheduled.post.scheduledAt}` : 'approved' }
}

// ------------------------------------------------------------------------------------------------ write cron

const autoState = (p: RcgBlogPost) => String(p.auto?.state || '')

export async function runRcgBlogWriteJob(q: Query, env: Env, now = new Date()) {
  const ctx = await context(q, env)
  const out: { written?: string; skipped?: string; approvals: RcgBlogApproveOutcome[]; stoppedAt?: string } = { approvals: [] }
  let all = await listRcgBlogPosts(q)
  // 1. Drafts already in the automatic flow that wait for a step (requeued by a shipped fix, or never evaluated).
  const pending = all.filter((p) => !p.live && !p.scheduledAt && p.createdBy === BLOG_AUTO_ACTOR && ['', 'requeued', 'written'].includes(autoState(p)))
  for (const p of pending.slice(0, 2)) {
    const o = await approveRcgBlogPost(q, ctx, p, all)
    out.approvals.push(o)
    if (o.stopped) return { ...out, stoppedAt: `approve ${p.id}` }
  }
  // 2. A new draft, at most one per RCG_BLOG_WRITE_EVERY_DAYS.
  all = await listRcgBlogPosts(q)
  const recent = all.some((p) => p.createdBy === BLOG_AUTO_ACTOR && p.createdAt && now.getTime() - Date.parse(p.createdAt) < RCG_BLOG_WRITE_EVERY_DAYS * 86_400_000)
  if (recent) return { ...out, skipped: 'a draft was written in the last week' }
  if (!ctx.kit) return { ...out, skipped: 'no approved brand kit (the writer only states the kit facts)' }
  if (!env.OPENAI_API_KEY) return { ...out, skipped: 'OPENAI_API_KEY is not set' }
  const topic = nextRcgBlogTopic(ctx.gsc, all)
  if (!topic) return { ...out, skipped: 'no Search Console query left to write about (nothing is invented)' }
  const w = await rcgBlogAutoDeps
    .write(
      { openaiKey: String(env.OPENAI_API_KEY) },
      {
        brandName: 'Rob Gregory',
        kit: ctx.kit,
        targetQuery: topic,
        offerUrls: RCG_BLOG_OFFER_URLS,
        relatedBlogUrls: all.filter((p) => p.live).slice(0, 12).map((p) => canonicalUrl(p.slug)),
        existingTitles: all.map((p) => p.title),
        facts: ctx.facts.join('\n'),
        directionBlock: VOICE,
      },
    )
    .catch((e) => ({ ok: false as const, error: e instanceof Error ? e.message : 'writer failed' }))
  const draft = w.ok ? { d: w.draft, markdown: w.markdown, minutes: w.minutes, secondary: w.secondaryKeywords } : 'partial' in w && w.partial ? { d: w.partial.draft, markdown: w.partial.markdown, minutes: w.partial.minutes, secondary: w.partial.secondaryKeywords } : null
  if (!draft) {
    await card([{ marker: `blog-fix:${RCG_BLOG_BRAND}:writer`, checkId: 'writer', title: 'Blog: the RCG writer returned no draft', body: `Topic "${topic}": ${'error' in w ? w.error : 'no draft'}. No manual step: the next run tries again.` }])
    return { ...out, skipped: `the writer returned no draft: ${'error' in w ? w.error : ''}`.slice(0, 300), stoppedAt: 'writer' }
  }
  const { post } = await saveRcgBlogPost(q, BLOG_AUTO_ACTOR, {
    title: draft.d.title,
    date: now.toISOString().slice(0, 10),
    category: draft.d.category || 'Guides',
    excerpt: draft.d.excerpt || draft.d.seoDescription,
    minutes: draft.minutes,
    bodyMarkdown: draft.markdown,
    active: false,
    scheduledAt: null,
    targetQuery: draft.d.targetQuery || topic,
    secondaryKeywords: draft.secondary,
    seoDescription: draft.d.seoDescription,
  })
  await patchRcgBlogAuto(q, post.id, { state: 'written', at: now.toISOString(), topic })
  out.written = post.id
  const o = await approveRcgBlogPost(q, ctx, { ...post, auto: { state: 'written' } }, await listRcgBlogPosts(q))
  out.approvals.push(o)
  if (o.stopped) out.stoppedAt = `approve ${post.id}`
  return out
}

// ---------------------------------------------------------------------------------------------- release cron

/** Claim the IndexNow ledger row for a URL today. True only for a new claim. False also when the table is missing. */
async function claimPing(q: Query, url: string, day: string): Promise<boolean | 'missing'> {
  try {
    const r = await q(`insert into public.staff_referral_blog_pings (kind, url, day) values ('indexnow', $1, $2::date) on conflict do nothing returning url`, [url, day])
    return r.rows.length > 0
  } catch (e) {
    const code = (e as { code?: string }).code
    if (code === '42P01' || code === '42501') return 'missing'
    throw e
  }
}

export async function runRcgBlogReleaseJob(q: Query, env: Env, now = new Date()) {
  const out: { released: string[]; held: Array<{ id: string; why: string }>; pings: Array<{ url: string; sent: boolean | string }>; verifies: Array<{ id: string; action: string; detail: string }>; reruns: Array<{ id: string; keys: string[] }>; paused?: string; stoppedAt?: string } = {
    released: [],
    held: [],
    pings: [],
    verifies: [],
    reruns: [],
  }
  const ctx = await context(q, env)
  // 1. Releases (publish gate). A due slot is re-checked first: preflight on its exact copy (fresh link probe), and
  //    the Gemini QA PASS on that version (asked now when the post has none, e.g. a Staff-approved post).
  if (!blogPublishGate('rcg blog release', { env })) out.paused = BLOG_PUBLISH_PAUSED_LOG
  else {
    for (const due of await listDueRcgBlogPosts(q, now)) {
      const all = await listRcgBlogPosts(q)
      const pf = await preflightBlogPost({ post: rcgPreflightPost(due), stage: 'publish', context: rcgContextFor(due, all), facts: await rcgFacts(due.bodyMarkdown), registry: rcgBlogRegistry(), retry: false })
      const exact = blogPreflightGate(rcgPreflightPost(due), pf.record)
      let qa = (due.auto?.qa as BlogQaResult | undefined) || null
      let why = ''
      if (!exact.ok || pf.record.status !== 'passed') why = `the release-time preflight is red: ${pf.record.review.map((r) => r.checkId).join(', ')}`
      else if (!blogQaPassedFor(qa, rcgPreflightPost(due))) {
        const a = await autoApproveBlogPost({ post: rcgPreflightPost(due), record: pf.record, brand: { name: 'Rob Gregory', facts: ctx.facts }, registry: rcgBlogRegistry(), env })
        if (a.status === 'stopped') {
          out.stoppedAt = `release QA ${due.id}: ${a.reason}`.slice(0, 300)
          break
        }
        // A QA that needs a rewrite is not done at release: the post goes back to the automatic flow.
        if (a.status !== 'approved' || a.rewrote) why = a.status === 'approved' ? 'the release-time QA needed a rewrite' : `the release-time Gemini QA did not pass${'reason' in a ? `: ${a.reason}` : ''}`
        else qa = a.qa
      }
      if (why) {
        await unscheduleRcgBlogPost(q, BLOG_AUTO_ACTOR, due.id, String(due.scheduledAt))
        const cards = blogFailureCards({ brand: RCG_BLOG_BRAND, post: due, record: pf.record.status === 'passed' ? null : pf.record, qa: qa && qa.status !== 'passed' ? qa : null, url: canonicalUrl(due.slug) })
        await card(cards.length ? cards : [{ marker: `blog-fix:${RCG_BLOG_BRAND}:release`, checkId: 'release', title: 'Blog: a scheduled RCG post failed its release-time check', body: `${due.title}: ${why}. It was taken off its slot and goes back through the automatic checks. No manual step.` }])
        await patchRcgBlogAuto(q, due.id, { state: 'requeued', reason: why.slice(0, 400), at: now.toISOString(), ...(pf.record.status !== 'passed' ? { systemFix: blogSystemFixLink({ brand: RCG_BLOG_BRAND, post: rcgPreflightPost(due), record: pf.record }) } : {}) })
        out.held.push({ id: due.id, why })
        continue
      }
      const live = await releaseRcgBlogPost(q, BLOG_AUTO_ACTOR, due)
      if (!live) continue
      out.released.push(live.id)
      await patchRcgBlogAuto(q, live.id, { state: 'published', qa, verify: { publishedAt: now.toISOString(), attempts: [] } })
      const url = canonicalUrl(live.slug)
      const claim = await claimPing(q, url, now.toISOString().slice(0, 10))
      if (claim === 'missing') out.pings.push({ url, sent: `skipped: apply ${RCG_BLOG_PINGS_MIGRATION}` })
      else if (!claim) out.pings.push({ url, sent: 'already pinged today' })
      else {
        const sent = await rcgBlogAutoDeps.ping([url, `${new URL(url).origin}/blog`], env).catch(() => false)
        if (sent) await q(`update public.staff_referral_blog_pings set sent = true where kind = 'indexnow' and url = $1 and day = $2::date`, [url, now.toISOString().slice(0, 10)])
        out.pings.push({ url, sent })
      }
    }
  }
  // 2. Live verify (+10m, +1h): a read, so it runs while publishing is paused too.
  for (const p of await listRcgBlogPosts(q)) {
    const v = p.auto?.verify as { publishedAt?: string; attempts?: BlogVerifyAttempt[]; done?: string } | undefined
    if (!p.live || !v?.publishedAt || v.done) continue
    const step = await stepBlogLiveVerify({ url: canonicalUrl(p.slug), post: { title: p.seo?.title || p.title }, publishedAt: v.publishedAt, attempts: v.attempts || [], now, fetchImpl: ((u: string, i?: RequestInit) => rcgBlogAutoDeps.fetch(u, i)) as typeof fetch })
    if (step.action === 'waiting') continue
    out.verifies.push({ id: p.id, action: step.action, detail: step.detail })
    await patchRcgBlogAuto(q, p.id, { verify: { ...v, attempts: step.attempts, ...(step.action === 'verified' || step.action === 'failed' ? { done: step.action } : {}) } })
    if (step.action === 'failed') {
      await card([{ marker: `blog-fix:${RCG_BLOG_BRAND}:live-verify`, checkId: 'live-verify', title: 'Blog: an RCG post is not live after release', body: `${p.title} (${canonicalUrl(p.slug)}): ${step.detail} at +10m and +1h. No manual step: fix the release or the page in code.` }])
    }
  }
  // 3. System-fix rerun: a red post whose failing check got a fix (newer check version or a done card) is requeued once.
  const versions = new Map(rcgBlogRegistry().all().map((c) => [c.id, c.version] as const))
  out.reruns = await rerunBlogPostsAfterFixes(
    {
      listRed: async () => (await listRcgBlogPosts(q)).filter((p) => autoState(p) === 'needs_review').map((p) => ({ id: p.id, link: (p.auto?.systemFix as BlogSystemFixLink | null) || null })),
      card: async () => null,
      requeue: async (id, keys) => {
        const p = (await listRcgBlogPosts(q)).find((x) => x.id === id)
        const link = (p?.auto?.systemFix as BlogSystemFixLink | null) || null
        if (!p || !link) return false
        await patchRcgBlogAuto(q, id, { state: 'requeued', systemFix: { ...link, reruns: [...link.reruns, ...keys] } })
        return true
      },
    },
    (id) => versions.get(id) ?? null,
    { env },
  )
  return out
}

// ------------------------------------------------------------------------------------------------ the routes

async function storageReady(q: Query): Promise<boolean> {
  try {
    await listRcgBlogPosts(q)
    return true
  } catch (e) {
    if (e instanceof BlogStorageMissing) return false
    throw e
  }
}

export async function rcgBlogWriteCron(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const denied = authorized(req, env)
  if (denied) return denied
  if (!blogProductionGate('rcg blog-write cron', { env })) return json({ ok: true, paused: true, reason: BLOG_PRODUCTION_OFF_LOG })
  if (!q || !(await storageReady(q))) return json({ ok: true, ready: false })
  const out = await runRcgBlogWriteJob(q, env)
  return json({ ok: !out.stoppedAt, ready: true, ...out })
}

export async function rcgBlogReleaseCron(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const denied = authorized(req, env)
  if (denied) return denied
  if (!blogProductionGate('rcg blog-release cron', { env })) return json({ ok: true, paused: true, reason: BLOG_PRODUCTION_OFF_LOG })
  if (!q || !(await storageReady(q))) return json({ ok: true, ready: false })
  const out = await runRcgBlogReleaseJob(q, env)
  return json({ ok: !out.stoppedAt, ready: true, ...out })
}

export { blogPublishGate }
