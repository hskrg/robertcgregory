/**
 * RCG social desk API (PLAT-577 R5). GET /api/staff/social loads the desk; POST takes
 * { action: write | approve | cancel | edit | fill | accounts }. Owners only (401/403 first).
 * No database: 503 "Connecting soon". Media parts and completion: /api/staff/social/media.
 * Nothing here publishes: the hskrg.com cron sends approved posts when they are due.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { ROB_REFERRAL_CHANNELS, robBufferConnectPrompt, robConnectStartUrl, robBufferHandle, describeRobMedia, etParts, robConformTarget, robCoverProblem, robMediaProblem, robYoutubeTitle } from '@hskrg/rcg'
import type { R2Config } from '@hskrg/social/ai'
import type { SocialAccountsData } from '@hskrg/social-staff'
import { staffApiGate } from './access'
import { connectingSoonMessage } from './connecting'
import { completeRobMedia, putRobMediaPart, robMediaExists, robMediaPublicUrl } from './data/media-store'
import type { Query } from './data/query'
import { rcgBufferLinked, rcgBufferMap, rcgBufferNames, type RcgBufferMap } from './data/buffer'
import { accountRows, getRobPost, loadSocial, rcgHasTitleColumn } from './data/social'
import { SocialActionError, approvePost, cancelPost, fillDrafts, runPostPreflight, writeDraft, type WriteInput } from './data/social-actions'
import { SOCIAL_PAUSED_BANNER, SOCIAL_PAUSED_CODE, SOCIAL_PAUSED_HTTP_STATUS, socialProductionGate, socialProductionStatus } from '@hskrg/social'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'no-store' }

/**
 * Where LinkedIn and YouTube Connect and Reconnect run until robertcgregory.com has its own OAuth
 * redirect URIs. PLAT-651: hskrg.com (registered callbacks, Rob's HSKRG Staff session), not
 * platform.hskrg.com, and the callback comes back to RCG Staff Accounts.
 */
export const RCG_CONNECT_ORIGIN = 'https://hskrg.com'

function guard(req: NextRequest, env: Env, q: Query | null): { email: string; q: Query } | { response: NextResponse } {
  const g = staffApiGate(req, env)
  if ('response' in g) return g
  if (!q) return { response: NextResponse.json({ error: connectingSoonMessage('Social'), connected: false }, { status: 503, headers: NO_STORE }) }
  return { email: g.email, q }
}

const errorOut = (err: unknown) => {
  if (err instanceof SocialActionError) return NextResponse.json({ error: err.message }, { status: err.status, headers: NO_STORE })
  const code = (err as { code?: string }).code
  return NextResponse.json({ error: `Could not update the social desk${code ? ` (${code})` : ''}.` }, { status: 500, headers: NO_STORE })
}

/** PLAT-559: Facebook and Instagram connect in Buffer (RCG login), never through a direct Meta sign-in. */
export const RCG_BUFFER_CONNECT_URL = 'https://publish.buffer.com'

export function connectUrlFor(channel: string): string {
  if (channel === 'facebook' || channel === 'instagram' || channel === 'tiktok') return RCG_BUFFER_CONNECT_URL
  if (channel === 'linkedin' || channel === 'youtube') return robConnectStartUrl(channel)
  return RCG_BUFFER_CONNECT_URL
}

export async function accountsData(q: Query, env: Env = process.env): Promise<SocialAccountsData> {
  const rows = await accountRows(q)
  const find = (channel: string) => rows.find((r) => r.provider === channel)
  // PLAT-559 (Rob 12/1): TikTok, Facebook and Instagram all send through my RCG Buffer login.
  const map: RcgBufferMap | null = await rcgBufferMap(q, env).catch(() => null)
  const linked = map ? rcgBufferLinked(map) : new Set<string>()
  // PLAT-663 (Rob 12/1): the channel names come from the Buffer API (stored by Refresh RCG Buffer
  // map on hskrg.com), never a hard-coded handle. No name yet: "not mapped yet (Refresh RCG Buffer map)".
  const names = map ? rcgBufferNames(map) : {}
  return {
    accounts: ROB_REFERRAL_CHANNELS.map((c) => {
      const a = find(c.key)
      if (c.key === 'tiktok' || c.key === 'facebook' || c.key === 'instagram') {
        const handle = robBufferHandle(names[c.key])
        return linked.has(c.key) || c.key === 'tiktok'
          ? {
              channel: c.key,
              label: `${c.label} (sending through the RCG Buffer login)`,
              available: true,
              canConnect: false,
              ...(c.key !== 'tiktok' || linked.has(c.key) ? { account: { label: handle, status: 'connected' as const } } : {}),
            }
          : {
              channel: c.key,
              label: `${c.label} (connect in Buffer)`,
              available: true,
              canConnect: false,
              account: { label: handle, status: 'error' as const, lastError: robBufferConnectPrompt(c.key) },
            }
      }
      return {
        channel: c.key,
        label: c.label,
        available: true,
        canConnect: true,
        ...(a
          ? {
              account: {
                label: a.label,
                status: 'connected' as const,
                connectedBy: a.connectedBy || undefined,
                ...(a.expiresAt ? { expiresAt: a.expiresAt } : {}),
                // PLAT-665: "Last verified <ET>" (a passing connect, refresh or publish on hskrg.com).
                lastOkAt: a.lastOkAt,
                ...(a.lastErrorAt ? { lastErrorAt: a.lastErrorAt } : {}),
                ...(a.health ? { health: a.health } : {}),
              },
            }
          : {}),
      }
    }),
    pending: [],
    help: 'LinkedIn and YouTube Connect and Reconnect run on hskrg.com (HSKRG Staff sign-in if needed), then come back here. TikTok, Facebook and Instagram send through RCG\'s own Buffer login: connect them in Buffer, then Refresh RCG Buffer map on hskrg.com (status below; the key is never shown). Nothing is posted by hand.',
  }
}

/**
 * PLAT-654: a YouTube row as the Write form's title box and body. With the title field, the body is
 * the whole caption. Before it, the first caption line is split off only when it really is the title
 * line (robYoutubeTitle); a one-paragraph caption is all body and is never dropped on save.
 */
export function rcgYoutubeEditFields(post: { caption: string; title?: string }, titleField: boolean): { title: string; body: string } {
  if (titleField) return { title: robYoutubeTitle(post), body: post.caption }
  const lineTitle = robYoutubeTitle({ caption: post.caption })
  const [first, ...rest] = post.caption.split('\n')
  const isTitleLine = Boolean(lineTitle) && first.replace(/\s+/g, ' ').trim() === lineTitle
  return { title: lineTitle, body: isTitleLine ? rest.join('\n') : post.caption }
}

/** ISO time to the ET date and time fields the schedule check takes. */
function etFields(iso: string | null | undefined): { date: string; time: string } {
  if (!iso) return { date: '', time: '' }
  return etParts(new Date(iso))
}

export async function socialGet(req: NextRequest, env: Env, q: Query | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  try {
    if (req.nextUrl.searchParams.get('view') === 'accounts') return NextResponse.json(await accountsData(g.q, env), { headers: NO_STORE })
    // PLAT-612: RCG Buffer login status (owner rcg). Never the key.
    if (req.nextUrl.searchParams.get('view') === 'buffer') return NextResponse.json(await rcgBufferMap(g.q, env), { headers: NO_STORE })
    // PLAT-871: the Library (files already on RCG posts). Read only.
    if (req.nextUrl.searchParams.get('view') === 'library') {
      const { listRcgLibrary } = await import('./data/social')
      return NextResponse.json(await listRcgLibrary(g.q), { headers: NO_STORE })
    }
    // PLAT-871 line 7: my gallery for one channel (stills already on RCG posts, with the 90-day label). Read only.
    if (req.nextUrl.searchParams.get('view') === 'gallery') return rcgGalleryResponse(req, g.q)
    const id = req.nextUrl.searchParams.get('post')
    if (id) {
      const post = await getRobPost(g.q, id)
      if (!post) return NextResponse.json({ error: 'That post is not in the RCG queue.' }, { status: 404, headers: NO_STORE })
      // PLAT-654: the Write form's YouTube title box and body, split here so a body is never lost.
      const youtube = post.network === 'youtube' ? rcgYoutubeEditFields(post, await rcgHasTitleColumn(g.q)) : null
      return NextResponse.json({ post, ...etFields(post.scheduledAt), ...(youtube ? { youtube } : {}) }, { headers: NO_STORE })
    }
    // PLAT-861: voice used vs the soft cap on hskrg.com (never blocks the desk).
    const { readRcgVoiceCap } = await import('./data/voice-cap')
    const [desk, voiceCap] = await Promise.all([loadSocial(g.q), readRcgVoiceCap(env).catch(() => null)])
    // PLAT-960: kill switch state for the "Social production paused" banner.
    return NextResponse.json({ ...desk, voiceCap, socialProduction: socialProductionStatus(env) }, { headers: NO_STORE })
  } catch (err) {
    return errorOut(err)
  }
}

/** PLAT-960: the RCG Staff actions that spend (paid measures) or produce while production is paused. */
export function rcgPausedAction(body: { action?: string; weeks?: number }): boolean {
  if (body.action === 'fill-month') return body.weeks !== 0
  return body.action === 'approve' || body.action === 'preflight' || body.action === 'fill'
}

type Body = WriteInput & { action?: string; id?: string; chars?: number; note?: string; mode?: string; ugcPercent?: number; weeks?: number; channel?: string; scheduledAt?: string; preflightOverride?: string }

export async function socialPost(req: NextRequest, env: Env, q: Query | null, media: R2Config | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => ({}))) as Body
  const exists = (name: string) => robMediaExists(name, media)
  // PLAT-960: kill switch (fail closed, SOCIAL_PRODUCTION_ENABLED). Approve and Run preflight measure with
  // paid calls (voice pace, keyword gap-fill); Fill writes drafts; Fill month renders and schedules on
  // hskrg.com. While paused they answer 423 and change nothing. Write, edit, cancel, Fix gaps (code
  // repairs, never saves) and the Fill month plan (weeks 0) still work.
  if (rcgPausedAction(body) && !socialProductionGate(`rcg staff ${body.action}`, { env })) {
    return NextResponse.json(
      { error: `${SOCIAL_PAUSED_BANNER}. Nothing was changed.`, code: SOCIAL_PAUSED_CODE, paused: true },
      { status: SOCIAL_PAUSED_HTTP_STATUS, headers: NO_STORE },
    )
  }
  try {
    switch (body.action) {
      case 'approveVoiceOverage': {
        // PLAT-861: Rob's "Approve over cap" (owners only here; the platform accepts only Rob).
        const chars = body.chars === undefined ? undefined : Math.floor(Number(body.chars))
        if (chars !== undefined && (!Number.isFinite(chars) || chars <= 0 || chars > 100_000)) {
          return NextResponse.json({ error: 'chars must be 1 to 100,000' }, { status: 400, headers: NO_STORE })
        }
        const { approveRcgVoiceOverage } = await import('./data/voice-cap')
        const out = await approveRcgVoiceOverage(env, { approvedBy: g.email, chars })
        if (!out.ok) return NextResponse.json({ error: out.error }, { status: out.status, headers: NO_STORE })
        return NextResponse.json({ ok: true, voiceCap: out.voiceCap, line: out.line }, { headers: NO_STORE })
      }
      case 'write':
        return NextResponse.json({ ok: true, ...(await writeDraft(g.q, g.email, body, exists)) }, { headers: NO_STORE })
      case 'edit': {
        // The shared Queue's quick edit: new text and time on the same row, link and media kept.
        const post = body.id ? await getRobPost(g.q, String(body.id)) : null
        if (!post) return NextResponse.json({ error: 'That post is not in the RCG queue.' }, { status: 404, headers: NO_STORE })
        const lines = String(body.caption ?? post.caption)
        const youtube = post.network === 'youtube'
        const yt = youtube ? rcgYoutubeEditFields({ ...post, caption: lines }, await rcgHasTitleColumn(g.q)) : null
        const ytTitle = String(body.title || yt?.title || '')
        const ytBody = yt?.body ?? lines
        const r = await writeDraft(
          g.q,
          g.email,
          {
            postId: post.id,
            format: post.format,
            ...(youtube ? { title: ytTitle, caption: ytBody } : { caption: lines }),
            // The disclosure is added when missing (never twice), same as Write.
            keepCaption: false,
            ...etFields(body.scheduledAt || post.scheduledAt),
            mediaUrl: post.mediaUrls[0] || '',
            coverUrl: post.coverUrl || '',
          },
          exists,
        )
        return NextResponse.json({ ok: true, ...r }, { headers: NO_STORE })
      }
      case 'approve':
        return NextResponse.json(
          {
            ok: true,
            ...(await approvePost(g.q, g.email, String(body.id || ''), String(body.note || ''), {
              // PLAT-618: an owner passing a Needs review post (RCG Staff is owners only).
              preflightOverride: typeof body.preflightOverride === 'string' ? body.preflightOverride.slice(0, 1000) : '',
            })),
          },
          { headers: NO_STORE },
        )
      case 'preflight':
        // PLAT-650: Run preflight again (code-only fixes saved on the held draft).
        return NextResponse.json({ ok: true, ...(await runPostPreflight(g.q, g.email, String(body.id || ''))) }, { headers: NO_STORE })
      case 'fixGaps': {
        // PLAT-862: Fix the gaps for me. Only the failing checks; code repairs and the RCG voice fix.
        // Never saves: the desk puts the changed fields in the form for Rob to approve.
        const row = body.id ? await getRobPost(g.q, String(body.id)) : null
        if (!row) return NextResponse.json({ error: 'That post is not in the RCG queue.' }, { status: 404, headers: NO_STORE })
        const raw = body as unknown as { post?: unknown; only?: unknown }
        const form = raw.post && typeof raw.post === 'object' ? (raw.post as Record<string, unknown>) : {}
        const only = Array.isArray(raw.only) ? raw.only.filter((x): x is string => typeof x === 'string').slice(0, 60) : []
        const { rcgFixGaps } = await import('./data/fix-gaps')
        const out = await rcgFixGaps(row, form, only)
        if (!out.ok) return NextResponse.json({ error: out.error }, { status: out.status, headers: NO_STORE })
        return NextResponse.json(out.result, { headers: NO_STORE })
      }
      case 'cancel':
        await cancelPost(g.q, g.email, String(body.id || ''), String(body.note || ''))
        return NextResponse.json({ ok: true }, { headers: NO_STORE })
      case 'fill':
        return NextResponse.json({ ok: true, ...(await fillDrafts(g.q, g.email, body)) }, { headers: NO_STORE })
      case 'fill-month': {
        // PLAT-774: Fill the rest of my month (runs on hskrg.com: voice, media, render queue, checks).
        const { rcgFillMonth, RcgFillMonthError } = await import('./rcg-fill-month')
        try {
          const out = await rcgFillMonth(env, g.email, { through: body.scheduledAt, mode: body.mode, ugcPercent: body.ugcPercent, dryRun: body.weeks === 0 })
          return NextResponse.json({ ok: true, ...out }, { headers: NO_STORE })
        } catch (err) {
          if (err instanceof RcgFillMonthError) return NextResponse.json({ error: err.message }, { status: err.status, headers: NO_STORE })
          throw err
        }
      }
      default:
        return NextResponse.json({ error: 'Unknown action.' }, { status: 400, headers: NO_STORE })
    }
  } catch (err) {
    return errorOut(err)
  }
}

/** Upload parts (?uploadId=&part= with raw bytes), then JSON { uploadId, parts, network, format, role, conform? }. */
export async function socialMedia(req: NextRequest, env: Env, q: Query | null, media: R2Config | null) {
  const g = guard(req, env, q)
  if ('response' in g) return g.response
  try {
    const uploadId = req.nextUrl.searchParams.get('uploadId')
    if (uploadId) {
      await putRobMediaPart(uploadId, Number(req.nextUrl.searchParams.get('part')), Buffer.from(await req.arrayBuffer()), media)
      return NextResponse.json({ ok: true }, { headers: NO_STORE })
    }
    const b = (await req.json().catch(() => ({}))) as { uploadId?: string; parts?: number; network?: string; format?: string; role?: string; conform?: string }
    const cover = b.role === 'cover'
    const network = String(b.network || '')
    const format = String(b.format || '')
    const target = robConformTarget(network, format, cover ? 'cover' : 'media')
    const mode = b.conform === 'crop' || b.conform === 'pad' ? b.conform : 'auto'
    const result = await completeRobMedia(
      String(b.uploadId || ''),
      Number(b.parts),
      (info) => (cover ? robCoverProblem(format, info) : robMediaProblem(network, format, info)),
      media,
      target ? { target, mode } : undefined,
    )
    if (!result.ok) return NextResponse.json({ error: result.error, ...(result.canCropOrPad ? { canCropOrPad: true } : {}) }, { status: 400, headers: NO_STORE })
    return NextResponse.json(
      { ok: true, url: robMediaPublicUrl(result.name, env), detail: describeRobMedia(result.info), ...(result.conformed ? { conformed: result.conformed } : {}) },
      { headers: NO_STORE },
    )
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Upload failed.' }, { status: 500, headers: NO_STORE })
  }
}

async function rcgGalleryResponse(req: NextRequest, q: Query): Promise<NextResponse> {
  const { listRcgGallery } = await import('./data/gallery')
  const p = req.nextUrl.searchParams
  const network = p.get('network') || 'linkedin'
  const date = /^\d{4}-\d{2}-\d{2}$/.test(p.get('date') || '') ? `${p.get('date')}T12:00:00Z` : ''
  return NextResponse.json(await listRcgGallery(q, { network, format: p.get('format') || 'image', date, excludePostId: p.get('post') || undefined }), { headers: NO_STORE })
}

/**
 * GET /api/staff/social/gallery (the other brands' gallery route). Owners only. Without the
 * database it says what is missing (never "Connecting soon"): ready:false and an empty list.
 */
export async function socialGallery(req: NextRequest, env: Env, q: Query | null): Promise<NextResponse> {
  const a = staffApiGate(req, env)
  if ('response' in a) return a.response
  if (!q) {
    const missing = ['RCG_DATABASE_URL is not set on this deploy, so RCG Staff has no database. My gallery is the pictures on my posts.']
    return NextResponse.json({ ready: false, missing, items: [], error: `My gallery is not set up yet. ${missing[0]}` }, { status: 503, headers: NO_STORE })
  }
  try {
    return NextResponse.json({ ready: true, ...(await (await rcgGalleryResponse(req, q)).json()) }, { headers: NO_STORE })
  } catch (err) {
    const code = (err as { code?: string }).code || ''
    return NextResponse.json({ error: `Could not read my gallery${code ? ` (${code})` : ''}.`, items: [] }, { status: 502, headers: NO_STORE })
  }
}
