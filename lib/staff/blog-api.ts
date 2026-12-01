/**
 * RCG Staff Blog desk API (PLAT-551), the endpoint the shared @hskrg/blog-staff screen talks to.
 * Owners only (401/403 first). No database: 503 "Connecting soon". No table yet: 503 with the
 * migration to run.
 *
 *   GET    /api/staff/blog                     posts (with what still blocks publishing)
 *   GET    /api/staff/blog?view=syndication    the labeled by-hand queue, grouped by target
 *   POST   /api/staff/blog                     new draft, or approve / publish
 *   PATCH  /api/staff/blog                     save, approve or unpublish, remove,
 *                                              { action: 'syndication', id, target, op, who?, liveUrl? }
 *
 * Publishing writes the row robertcgregory.com/blog reads. It never goes through the brand
 * WordPress path, and nothing here posts to Medium, Quora, Reddit, LinkedIn or Substack.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { deskStep } from '@hskrg/social'
import { RCG_WORKSPACE, type Query } from './data/query'
import { staffApiGate } from './access'
import { connectingSoonMessage } from './connecting'
import { recordRcgDeskEvent } from './data/desk-log'
import { pingRcgIndexNow } from '@/lib/site/indexnow'
import {
  BlogInputError,
  BlogStorageMissing,
  getRcgBlogPost,
  listRcgBlogPosts,
  releaseDueRcgBlogPosts,
  removeRcgBlogPost,
  saveRcgBlogPost,
  saveRcgSyndication,
  setRcgBlogPostActive,
  type BlogSaveInput,
  type RcgBlogPost,
} from './data/blog'
import { rcgBlogPublishProblems, rcgPostDisclosure } from './blog-rules'
import { overrideRcgBlogPreflight, rcgBlogPreflightBlock, rcgPreflightSummary, runRcgBlogPreflight } from './blog-preflight'
import {
  SyndicationError,
  TARGET_INFO,
  applySyndicationOp,
  canonicalUrl,
  isSyndicationTarget,
  syndicationQueue,
  type SyndicationOp,
} from './blog-syndication'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'no-store' }

const WRITER_ACTIONS = new Set(['writeDraft', 'fillCalendar', 'fixGaps', 'fixAllGaps', 'makeImage'])
export const WRITER_NOT_HERE =
  'The blog writer is not on RCG Staff yet. Write or paste the post by hand; the checklist shows what is still missing.'

function guard(req: NextRequest, env: Env, q: Query | null): { email: string; q: Query } | { response: NextResponse } {
  const g = staffApiGate(req, env)
  if ('response' in g) return g
  if (!q) return { response: NextResponse.json({ error: connectingSoonMessage('Blog'), connected: false }, { status: 503, headers: NO_STORE }) }
  return { email: g.email, q }
}

function errorOut(err: unknown) {
  if (err instanceof BlogStorageMissing || err instanceof BlogInputError || err instanceof SyndicationError) {
    return NextResponse.json({ error: err.message }, { status: err.status, headers: NO_STORE })
  }
  const code = (err as { code?: string }).code
  return NextResponse.json({ error: `Could not update the RCG blog${code ? ` (${code})` : ''}.` }, { status: 500, headers: NO_STORE })
}

const staffPost = (p: RcgBlogPost) => {
  const { preflightRecord: _record, ...rest } = p
  return { ...rest, problems: rcgBlogPublishProblems(p), preflight: rcgPreflightSummary(p) }
}

/** PLAT-618 P2: the 400 when preflight fails at Approve or Publish (each check, measured vs limit). */
const preflightRefused = (body: Record<string, unknown>) => NextResponse.json(body, { status: 400, headers: NO_STORE })

async function logSave(q: Query, actor: string, post: RcgBlogPost, wasLive: boolean) {
  const step = post.live ? 'published' : post.scheduledAt ? 'scheduled' : 'drafted'
  const request =
    step === 'published'
      ? `${wasLive ? 'Updated live post' : 'Published'}: ${post.title}`
      : step === 'scheduled'
        ? `Scheduled for ${post.scheduledAt}: ${post.title}`
        : `Saved draft: ${post.title}`
  await recordRcgDeskEvent(
    q,
    deskStep('blog', step, {
      workspaceId: RCG_WORKSPACE,
      objectId: post.id,
      channel: 'blog',
      actor,
      request,
      platformUrl: step === 'published' ? canonicalUrl(post.slug) : '',
    }),
  )
  // PLAT-649: a post that just went live or changed tells IndexNow (no-op without INDEXNOW_KEY).
  if (step === 'published') await pingRcgIndexNow([canonicalUrl(post.slug), `${new URL(canonicalUrl(post.slug)).origin}/blog`])
}

/** Staff opens the desk: release any slot that has passed, so the log shows it went live. */
async function releaseDue(q: Query) {
  for (const post of await releaseDueRcgBlogPosts(q, 'system:blog-release')) await logSave(q, 'system:blog-release', post, false)
}

export async function blogGet(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  try {
    await releaseDue(g.q)
    const posts = await listRcgBlogPosts(g.q)
    if (req.nextUrl.searchParams.get('view') === 'syndication') {
      return NextResponse.json(
        { groups: syndicationQueue(posts.map((p) => ({ ...p, disclosure: rcgPostDisclosure(p.bodyMarkdown) }))) },
        { headers: NO_STORE },
      )
    }
    return NextResponse.json({ posts: posts.map(staffPost), runs: [], clusters: [] }, { headers: NO_STORE })
  } catch (err) {
    return errorOut(err)
  }
}

const s = (v: unknown) => (typeof v === 'string' ? v : undefined)

function saveInput(b: Record<string, unknown>): BlogSaveInput {
  return {
    id: s(b.id),
    slug: String(b.slug ?? ''),
    title: String(b.title ?? ''),
    date: String(b.date ?? ''),
    category: String(b.category ?? ''),
    excerpt: String(b.excerpt ?? ''),
    minutes: Number(b.minutes ?? 3),
    bodyMarkdown: String(b.bodyMarkdown ?? ''),
    active: b.active !== false,
    scheduledAt: b.scheduledAt === null ? null : s(b.scheduledAt),
    targetQuery: s(b.targetQuery),
    secondaryKeywords: s(b.secondaryKeywords),
    seoDescription: s(b.seoDescription),
    featuredImage: s(b.featuredImage),
    featuredImageAlt: s(b.featuredImageAlt),
  }
}

const notReady = (problems: string[]) =>
  NextResponse.json({ error: 'This post is not ready to publish. Fix the gaps first.', problems }, { status: 400, headers: NO_STORE })

/** Save, approve or publish. Approve and publish run the full checklist on the server too. */
async function save(q: Query, actor: string, input: BlogSaveInput) {
  const rules = () => rcgBlogPublishProblems({ ...input, bodyMarkdown: input.bodyMarkdown ?? '' })
  if (input.active !== false) {
    const problems = rules()
    if (problems.length) return notReady(problems)
    // PLAT-618 P2: then the preflight gate (sibling, broken and /go links, duplicate topic).
    const all = await listRcgBlogPosts(q)
    const stored = input.id ? all.find((p) => p.id === input.id) || null : null
    const block = await rcgBlogPreflightBlock({ ...input, bodyMarkdown: input.bodyMarkdown ?? '' } as Partial<RcgBlogPost>, all, stored)
    if (block) return preflightRefused(block)
  } else if (input.id && input.scheduledAt === undefined) {
    // Saving a scheduled post keeps its slot only while it still passes; otherwise it goes back to draft.
    const prior = await getRcgBlogPost(q, input.id)
    if (prior?.scheduledAt && rules().length) input = { ...input, scheduledAt: null }
  }
  const { post, wasLive } = await saveRcgBlogPost(q, actor, input)
  await logSave(q, actor, post, wasLive)
  return NextResponse.json({ ok: true, post: staffPost(post) }, { headers: NO_STORE })
}

export async function blogPost(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  try {
    const b = (await req.json().catch(() => ({}))) as Record<string, unknown>
    return await save(g.q, g.email, { ...saveInput(b), id: undefined })
  } catch (err) {
    return errorOut(err)
  }
}

export async function blogPatch(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  try {
    const b = (await req.json().catch(() => ({}))) as Record<string, unknown>
    const id = String(b.id ?? '')
    if (typeof b.action === 'string' && WRITER_ACTIONS.has(b.action)) {
      return NextResponse.json({ error: WRITER_NOT_HERE }, { status: 400, headers: NO_STORE })
    }
    if (b.action === 'remove') {
      await removeRcgBlogPost(g.q, g.email, id)
      return NextResponse.json({ ok: true }, { headers: NO_STORE })
    }
    if (b.action === 'syndication') return await syndication(g.q, g.email, id, b)
    if (b.action === 'runPreflight' || b.action === 'preflightOverride') return await preflightAction(g.q, g.email, id, b)
    if (b.action !== undefined) return NextResponse.json({ error: 'Unknown action.' }, { status: 400, headers: NO_STORE })
    if (b.active !== undefined && id && b.title === undefined) {
      // Approve to a slot, publish now, or unpublish, without changing the copy.
      const existing = await getRcgBlogPost(g.q, id)
      if (!existing) return NextResponse.json({ error: 'That post is not on the RCG blog desk.' }, { status: 404, headers: NO_STORE })
      if (b.active !== false) {
        const problems = rcgBlogPublishProblems(existing)
        if (problems.length) return notReady(problems)
        const block = await rcgBlogPreflightBlock(existing, await listRcgBlogPosts(g.q), existing)
        if (block) return preflightRefused(block)
      }
      const saved = await setRcgBlogPostActive(g.q, g.email, id, b.active !== false, {
        scheduledAt: b.scheduledAt === null ? null : s(b.scheduledAt),
        date: s(b.date)?.trim() || undefined,
      })
      if (saved) await logSave(g.q, g.email, saved.post, saved.wasLive)
      return NextResponse.json({ ok: true, ...(saved ? { post: staffPost(saved.post) } : {}) }, { headers: NO_STORE })
    }
    if (!id) return NextResponse.json({ error: 'Which post? The id is missing.' }, { status: 400, headers: NO_STORE })
    return await save(g.q, g.email, saveInput(b))
  } catch (err) {
    return errorOut(err)
  }
}

/**
 * PLAT-618 P2: Run preflight (the code-repair retries; RCG has no writer) or pass a post from
 * review with a written reason. Every RCG Staff user is an owner (RCG_STAFF_OWNERS).
 */
async function preflightAction(q: Query, actor: string, id: string, b: Record<string, unknown>) {
  const post = await getRcgBlogPost(q, id)
  if (!post) return NextResponse.json({ error: 'That post is not on the RCG blog desk.' }, { status: 404, headers: NO_STORE })
  if (b.action === 'preflightOverride') {
    const record = await overrideRcgBlogPreflight(post, actor, String(b.reason ?? ''))
    const { post: saved } = await saveRcgBlogPost(q, actor, { ...post, preflightRecord: record as unknown as Record<string, unknown> })
    return NextResponse.json({ ok: true, post: staffPost(saved), note: 'I passed this post from review. My reason is on the record and the board card.' }, { headers: NO_STORE })
  }
  const out = await runRcgBlogPreflight(post, await listRcgBlogPosts(q))
  // The record is for the repaired copy; a live post keeps its live state, a draft stays a draft.
  const { post: saved } = await saveRcgBlogPost(q, actor, {
    ...post,
    title: out.post.title,
    excerpt: out.post.excerpt,
    bodyMarkdown: out.post.bodyMarkdown,
    seoDescription: out.post.seoDescription,
    active: post.active,
    scheduledAt: post.scheduledAt ?? null,
    preflightRecord: out.record as unknown as Record<string, unknown>,
  })
  return NextResponse.json(
    {
      ok: true,
      post: staffPost(saved),
      note:
        out.record.status === 'passed'
          ? `Preflight passed${out.changed ? ' after my automatic fixes' : ''}.`
          : 'Preflight still fails after my automatic fixes. The review says why and what it takes to pass; a board card is filed.',
    },
    { headers: NO_STORE },
  )
}

function syndicationOp(b: Record<string, unknown>): SyndicationOp | null {
  switch (b.op) {
    case 'who':
      return b.who === 'rob' || b.who === 'grok' ? { op: 'who', who: b.who } : null
    case 'publish':
      return { op: 'publish', liveUrl: String(b.liveUrl ?? '') }
    case 'skip':
      return { op: 'skip' }
    case 'reopen':
      return { op: 'reopen' }
    default:
      return null
  }
}

async function syndication(q: Query, actor: string, id: string, b: Record<string, unknown>) {
  const post = await getRcgBlogPost(q, id)
  if (!post) return NextResponse.json({ error: 'That post is not on the RCG blog desk.' }, { status: 404, headers: NO_STORE })
  if (!isSyndicationTarget(b.target)) return NextResponse.json({ error: 'Unknown syndication target.' }, { status: 400, headers: NO_STORE })
  const op = syndicationOp(b)
  if (!op) return NextResponse.json({ error: 'Unknown queue action.' }, { status: 400, headers: NO_STORE })
  const target = b.target
  const next = applySyndicationOp(post.syndication, target, op, { canonicalLive: post.live, actor })
  const saved = await saveRcgSyndication(q, actor, id, next)
  if (op.op === 'publish') {
    await recordRcgDeskEvent(
      q,
      deskStep('blog', 'published', {
        workspaceId: RCG_WORKSPACE,
        objectId: `${id}:${target}`,
        channel: target,
        actor,
        request: `Marked ${TARGET_INFO[target].label} published: ${post.title}`,
        platformUrl: op.liveUrl.trim(),
      }),
    )
  }
  return NextResponse.json({ ok: true, ...(saved ? { post: staffPost(saved) } : {}) }, { headers: NO_STORE })
}
