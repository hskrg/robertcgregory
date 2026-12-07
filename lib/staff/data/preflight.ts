/**
 * PLAT-618: RCG preflight. RCG posts live in the platform's staff_social_posts table (rcg view),
 * which has no ai_meta column, so the record is computed from the row whenever the desk loads or
 * approves instead of being stored. Rob 12/6: the desk load reads no network and makes no paid call;
 * Run preflight and Approve measure the media and fill a missing primary keyword (preflight-context.ts). Approve refuses a
 * failing post; RCG Staff is owners only, so an owner can pass it with a written reason, which is
 * logged as a post event (who, when, why) next to the approval.
 * PLAT-609: the YouTube thumbnail size is read from the RCG media name (it records the bytes), so the
 * 2 MB check runs without a network call. At Approve, when that is the only failing check, preflight
 * retries the recompress / resize ladder and the hook saves the smaller JPEG as the row's cover.
 */
import {
  parseRobMediaName,
  robAttachedMediaProblem,
  robFormatsFor,
  robMediaNameFromUrl,
  robNativePost,
  type RobSocialPostRow,
} from '@hskrg/rcg'
import {
  buildPreflightRecord,
  createPreflightRegistry,
  dropSentences,
  findFirstPersonPlural,
  preflightNow,
  toFirstPersonSingular,
  type PreflightDirective,
  type PreflightUnsupported,
  runPreflight,
  preflightSocialPost,
  renderPreflightMarkdown,
  type PreflightCheck,
  type PostKeywords,
  type PreflightRecord,
  type SocialGeneratorHooks,
  type SocialPreflightBrand,
  type SocialPreflightFacts,
  type SocialPreflightPost,
  type SocialPreflightSibling,
  socialCodeFixBodyProblem,
  socialDirectiveSupport,
  socialPreflightRegistry,
  withStoredPostKeywords,
} from '@hskrg/social'

const VIDEO = /\.(mp4|mov|webm)(\?|$)/i

/**
 * The row as a @hskrg/social preflight post: exactly what the native publisher would send.
 * Rob 12/6: `keywords` is the post's researched primary keyword (the platform's shared keyword
 * research, stored as a 'keyword' post event because RCG rows have no ai_meta column).
 */
export function rcgPreflightPost(p: RobSocialPostRow, keywords?: PostKeywords | null): SocialPreflightPost {
  const n = robNativePost(p)
  // Rob 12/6: every RCG video is one Rob uploaded (there is no render here), so it is an upload for the
  // PLAT-946: every RCG video is an owner upload (source type owner-upload): the render-mark checks are "Not applicable: owner upload".
  const meta: Record<string, unknown> = { ...(n.thumbnailUrl ? { thumbnailUrl: n.thumbnailUrl } : {}), ...(n.videoUrl ? { videoOrigin: 'upload', sourceType: 'owner-upload' } : {}) }
  return {
    id: p.id,
    channel: n.channel,
    format: n.format,
    caption: n.caption,
    title: n.title || '',
    linkUrl: n.linkUrl || '',
    imageUrls: n.imageUrls || [],
    videoUrl: n.videoUrl || '',
    scheduledAt: p.scheduledAt || null,
    status: p.status === 'held' ? 'draft' : p.status,
    createdAt: p.createdAt || null,
    aiMeta: keywords?.primaryKeyword ? withStoredPostKeywords(meta, keywords) : meta,
  }
}

/** The researched keywords on a checked post (ai_meta.post.*), or null. */
export function rcgPostKeywordsOf(post: SocialPreflightPost): PostKeywords | null {
  const k = (post.aiMeta?.post || {}) as Partial<PostKeywords>
  const primary = String(k.primaryKeyword || '').trim()
  if (!primary) return null
  return {
    primaryKeyword: primary,
    secondaryKeywords: Array.isArray(k.secondaryKeywords) ? k.secondaryKeywords.map(String) : [],
    keywordSource: (k.keywordSource || 'writer') as PostKeywords['keywordSource'],
    keywordRationale: String(k.keywordRationale || ''),
  }
}

const OCCUPYING: Record<string, string> = { scheduled: 'scheduled', publishing: 'publishing', published: 'published' }

/** PLAT-609: the thumbnail's bytes from its RCG media name (no network), or undefined. */
export function rcgThumbnailBytes(url: string | undefined): number | undefined {
  const name = url ? robMediaNameFromUrl(url) : null
  const info = name ? parseRobMediaName(name) : null
  return info && info.kind === 'image' && info.bytes > 0 ? info.bytes : undefined
}

/** True when the record's only failing check is the YouTube thumbnail size. */
export function rcgOnlyThumbnailFails(record: PreflightRecord): boolean {
  return record.status === 'needs_review' && record.review.length > 0 && record.review.every((r) => r.checkId === 'media.youtube-thumbnail-size')
}

/**
 * The fields a preflight code repair may change on an RCG row (PLAT-650). PLAT-654: `title` is the
 * separate YouTube title field; the caption (the body) is carried through unchanged by every RCG
 * code step, and a fix that would shorten it or drop its hashtags is never saved.
 */
export type RcgPreflightFix = { caption: string; title: string; format: RobSocialPostRow['format']; scheduledAt: string }

/** The native-publisher format for an RCG row format (what rcgPreflightPost sends). */
function nativeFormat(network: string, format: string): string {
  return robNativePost({ network, format, caption: '', linkUrl: '', mediaUrls: [] } as unknown as RobSocialPostRow).format
}

/**
 * PLAT-650: RCG's format conversion for the "switch to the channel default format" step. The row
 * moves to the channel's first RCG format (a LinkedIn Short becomes a text + image post) only when
 * the attached media fits that format; otherwise the post stays in review with what to attach.
 */
export function rcgConformFormat(p: RobSocialPostRow): NonNullable<SocialGeneratorHooks['conformFormat']> {
  return async () => {
    const target = robFormatsFor(p.network)[0]
    if (!target || target === p.format) return { unsupported: 'The post is already in the format this channel takes here.', blocker: 'channel-or-brand-rule' }
    const video = p.mediaUrls.some((u) => VIDEO.test(u))
    const misfit = target === 'image' && video ? 'The attached media is a video, and this channel takes a text + image post here. Attach an image, then run preflight again.' : robAttachedMediaProblem({ ...p, format: target })
    if (misfit) return { unsupported: misfit, blocker: 'missing-asset' }
    return { format: nativeFormat(p.network, target) }
  }
}

/** The RCG row fields for a preflight post the code steps changed, or null when nothing can be saved. */
export function rcgFixOf(p: RobSocialPostRow, before: SocialPreflightPost, after: SocialPreflightPost): RcgPreflightFix | null {
  if (!after.scheduledAt) return null // RCG rows always keep a time ("clear the time" is not saved).
  const caption = after.caption
  // PLAT-654: never save a body a code step shortened past its limit or stripped of hashtags.
  if (rcgFixBodyProblem(p, caption)) return null
  const storedTitle = String(p.title || '')
  const title = p.network === 'youtube' && (after.title || '') !== (before.title || '') ? String(after.title || '').trim() : storedTitle
  let format = p.format
  if (after.format !== before.format) {
    const target = robFormatsFor(p.network).find((f) => nativeFormat(p.network, f) === after.format)
    if (!target) return null
    format = target
  }
  const fix = { caption, title, format, scheduledAt: new Date(after.scheduledAt).toISOString() }
  const same = fix.caption === p.caption && fix.title === storedTitle && fix.format === p.format && Date.parse(fix.scheduledAt) === Date.parse(p.scheduledAt)
  return same ? null : fix
}

/** PLAT-654: why a code fix's body may not replace the stored caption (post.code-fix-keeps-body), or null. */
export function rcgFixBodyProblem(p: Pick<RobSocialPostRow, 'network' | 'caption'>, caption: string): string | null {
  return socialCodeFixBodyProblem(p.network, p.caption, caption)
}

/**
 * PLAT-654: when the title fix could not be saved (no title field yet, or the row changed), the
 * YouTube title item says which title preflight would set, so a person can type it in the box.
 */
export function withRcgTitleSuggestion(record: PreflightRecord, title: string): PreflightRecord {
  if (!title) return record
  let changed = false
  const review = record.review.map((r) => {
    if (r.checkId !== 'text.youtube-title-length') return r
    changed = true
    const criteria = `Set the YouTube title to "${title}" (${title.length} characters, from the first sentence) or write my own of 70 or fewer in the YouTube title box, then run preflight again. The caption stays as it is.`
    return { ...r, whatItTakes: { criteria, manualFix: criteria } }
  })
  if (!changed) return record
  return { ...record, review, howToPass: review.map((r) => `${r.title}: ${r.whatItTakes.criteria}`) }
}

/**
 * PLAT-650: what RCG shows when a post has no video or thumbnail. RCG has no video maker (PLAT-631),
 * so a person adds the media; the how-to-pass says so in RCG's voice (first person singular).
 */
export function withRcgMediaHowToPass(record: PreflightRecord, network: string): PreflightRecord {
  const need = (r: PreflightRecord['review'][number]) => {
    const text = `${r.whyFailed} ${r.whyNotAutomatic.retries.map((x) => x.stillFailed).join(' ')}`
    if (/needs a video|needs an image or a video|reel needs a video|takes a video/i.test(text)) return 'video'
    if (/needs a thumbnail/i.test(text)) return 'thumbnail'
    return ''
  }
  let changed = false
  const review = record.review.map((r) => {
    const what = need(r)
    if (!what) return r
    changed = true
    const criteria =
      what === 'video'
        ? `Add a video in my voice: upload my MP4 on this ${network === 'youtube' ? 'YouTube' : network} post (RCG has no video maker, so I add it myself), then run preflight again.`
        : 'Add a thumbnail: upload a 1280x720 JPEG or PNG under 2 MB as the cover on this post, then run preflight again.'
    return {
      ...r,
      whyNotAutomatic: { ...r.whyNotAutomatic, blocker: 'missing-asset' as const },
      whatItTakes: { criteria, manualFix: criteria },
    }
  })
  if (!changed) return record
  return { ...record, review, howToPass: review.map((r) => `${r.title}: ${r.whatItTakes.criteria}`) }
}

/**
 * PLAT-650: the desk load is check only. A failing check whose ladder has a code-only step says so
 * (Run preflight again applies it) instead of "no automatic retry was available".
 */
export function withRcgRunAgainHint(record: PreflightRecord): PreflightRecord {
  if (record.status === 'passed' || record.attempts.length > 1) return record
  const registry = socialPreflightRegistry()
  const review = record.review.map((r) => {
    const steps = registry.get(r.checkId)?.ladder.filter((st) => st.directives.every((d) => !socialDirectiveSupport(d, {}))) || []
    if (!steps.length) return r
    return {
      ...r,
      whyNotAutomatic: {
        ...r.whyNotAutomatic,
        summary: `Not retried yet. Run preflight again applies the code fix${steps.length > 1 ? 'es' : ''} (no generator needed): ${steps.map((st) => st.label).join('; ')}.`,
      },
    }
  })
  return { ...record, review }
}

/**
 * Check one RCG row.
 * - No options (the desk load): check only.
 * - `saveFix` (Run preflight, Approve, Fill): PLAT-650, the code-only ladder steps run with no
 *   generator (PLAT-654: set or trim the YouTube title field only, from the first sentence when
 *   there is none, never the caption; LinkedIn Short to a feed post when the
 *   media fits, re-slot to the next open day by the shared rule); the generator steps are skipped as
 *   a missing generator option. The fix is saved on the held row; when it cannot be saved (the row
 *   changed or is no longer a draft) the check-only record of the stored row stands.
 * - `hooks` (Approve): the YouTube thumbnail ladder can store a smaller JPEG as the cover.
 */
export async function rcgPreflight(
  p: RobSocialPostRow,
  all: readonly RobSocialPostRow[],
  opts: {
    hooks?: SocialGeneratorHooks
    /**
     * PLAT-618 P3b (Approve): save a caption the RCG voice ladder repaired (we/our/us to I/my/me in
     * code on retry 1). Returns false when the row changed meanwhile; the repair is then not used.
     */
    saveCaption?: (caption: string, before: string) => Promise<boolean>
    /** PLAT-650: save the code-step fix on the held row (false when the row changed). */
    saveFix?: (fix: RcgPreflightFix, before: RobSocialPostRow) => Promise<boolean>
    now?: () => Date
    /**
     * Rob 12/6: the approved kit's brand names, palette and topics (socialPreflightBrandFromKit),
     * merged over RCG's base brand, so text.brand-named and image.brand-palette are measured.
     */
    brand?: Partial<SocialPreflightBrand>
    /**
     * Rob 12/6: measure the media (the shared gatherSocialPreflightFacts: fetch, type, channel size,
     * palette, video file). Called for the stored post and again after a retry changed it.
     */
    gatherFacts?: (post: SocialPreflightPost) => Promise<SocialPreflightFacts>
    /** Rob 12/6: the post's stored researched keyword (the 'keyword' post event), or null. */
    keywords?: PostKeywords | null
    /**
     * Rob 12/6: the primary-keyword gap-fill (keywordGapFillHooks: the platform's shared keyword
     * research, then an opening rewrite). One more automatic fix on the Run preflight / Approve retry.
     */
    keywordHooks?: Pick<SocialGeneratorHooks, 'researchKeyword' | 'rewriteOpening'>
    /** Rob 12/6: store a keyword the gap-fill researched (so the next check reads it). */
    saveKeywords?: (keywords: PostKeywords) => Promise<void>
  } = {},
): Promise<PreflightRecord> {
  const siblings: SocialPreflightSibling[] = all
    .filter((r) => r.id !== p.id && r.status !== 'cancelled')
    .map((r) => ({
      id: r.id,
      channel: r.network,
      status: OCCUPYING[r.status] || r.status,
      scheduledAt: r.scheduledAt || null,
      videoUrl: r.mediaUrls.find((u) => VIDEO.test(u)) || '',
    }))
  const post = rcgPreflightPost(p, opts.keywords)
  const thumbnailBytes = post.channel === 'youtube' ? rcgThumbnailBytes(String(post.aiMeta?.thumbnailUrl || '')) : undefined
  // PLAT-654: post.code-fix-keeps-body compares every code fix with the stored body. PLAT-609: the
  // thumbnail bytes from the RCG media name win over a measured read.
  const own = { storedBody: post.caption, ...(thumbnailBytes !== undefined ? { thumbnailBytes } : {}) }
  const measure = opts.gatherFacts
  const gatherFacts = measure ? async (q: SocialPreflightPost) => ({ ...(await measure(q).catch(() => ({}))), ...own }) : undefined
  const base = {
    post,
    stage: 'approve' as const,
    brand: { timeZone: 'America/New_York', homeUrl: 'https://robertcgregory.com', ...(opts.brand || {}) },
    siblings,
    now: opts.now,
    facts: gatherFacts ? await gatherFacts(post) : own,
    ...(gatherFacts ? { gatherFacts } : {}),
  }
  const out = await preflightSocialPost({ ...base, retry: false })
  let record = out.record
  let checked = post
  if (opts.saveFix && record.status !== 'passed') {
    // The thumbnail ladder needs Approve's store hook; every other step here is code only.
    const repaired = await preflightSocialPost({ ...base, retry: true, hooks: { ...(opts.hooks || {}), ...(opts.keywordHooks || {}), conformFormat: rcgConformFormat(p) } })
    // Rob 12/6: a keyword the gap-fill researched is stored even when the caption fix is not saved.
    const researched = rcgPostKeywordsOf(repaired.post)
    if (researched && opts.saveKeywords && researched.primaryKeyword !== (opts.keywords?.primaryKeyword || '')) await opts.saveKeywords(researched).catch(() => undefined)
    const fix = rcgFixOf(p, post, repaired.post)
    const a = repaired.post
    const rowFieldsSame = a.caption === post.caption && (a.title || '') === (post.title || '') && a.format === post.format && a.scheduledAt === post.scheduledAt
    if (!fix) {
      // Nothing for the row (or only the cover, which the thumbnail hook already stored).
      if (rowFieldsSame) record = repaired.record
    } else if (await opts.saveFix(fix, p).catch(() => false)) {
      record = repaired.record
      checked = { ...a, caption: fix.caption, title: p.network === 'youtube' ? fix.title || a.title : a.title }
    } else if (fix.title !== String(p.title || '')) record = withRcgTitleSuggestion(record, fix.title)
  } else if (opts.hooks && rcgOnlyThumbnailFails(record)) {
    record = (await preflightSocialPost({ ...base, retry: true, hooks: opts.hooks })).record
  } else record = withRcgRunAgainHint(record)
  record = withRcgMediaHowToPass(record, p.network)
  return withRcgVoice(record, checked, opts.saveCaption ? { saveCaption: opts.saveCaption, caption: checked.caption } : {})
}

/**
 * PLAT-618 P3 (Rob 12/1): RCG-facing copy is first person singular, never we/our/us. The social
 * engine has no extra-check slot, so this check runs beside it and its failure is merged into the
 * same record (Approve refuses it; an owner can pass it with a written reason).
 */
export const rcgVoiceCheck: PreflightCheck<{ post: SocialPreflightPost }> = {
  id: 'rcg.first-person-singular',
  version: 1,
  title: 'First person singular (I, never we/our/us)',
  appliesTo: { kinds: ['post-text', 'image', 'video'] },
  run: ({ post }) => {
    const hits = findFirstPersonPlural([post.title || '', post.caption].join('\n'))
    if (!hits.length) return { pass: true, reason: 'First person singular throughout.' }
    return {
      pass: false,
      measured: [...new Set(hits.map((h) => h.term.toLowerCase()))].join(', '),
      limit: 'I, my, me',
      reason: `The post says ${hits.slice(0, 3).map((h) => `"${h.excerpt}"`).join('; ')}. RCG copy is first person singular.`,
      blocker: 'channel-or-brand-rule',
    }
  },
  howToPass: 'The caption and title are first person singular: I, my, me. Never we, our, ours, ourselves or us.',
  manualFix: 'Edit the caption: write each we/our/us as I/my/me.',
  ladder: [
    { label: 'Rewrite we/our/us as I/my/me in the caption', directives: [{ kind: 'text', set: { repair: 'first-person-singular' } }], blocker: 'source-material' },
    { label: 'Targeted rewrite of the sentences that say we, our or us', directives: [{ kind: 'text', set: { repair: 'rewrite', target: 'voice' } }], blocker: 'missing-generator-option' },
    { label: 'Drop the sentences that still say we, our or us', directives: [{ kind: 'text', set: { repair: 'drop-sentences', target: 'voice' } }], blocker: 'source-material' },
  ],
}

/**
 * PLAT-559: an RCG Facebook or Instagram post needs its media before Approve: an image for an
 * image+text post, a video for a Short / Reel. RCG has no image maker or renderer (PLAT-631 option
 * C), so the media comes from my gallery or my upload; the how-to-pass says so in first person.
 */
export const rcgMediaAttachedCheck: PreflightCheck<{ post: SocialPreflightPost }> = {
  id: 'rcg.media-attached',
  version: 1,
  title: 'Media attached (Facebook and Instagram)',
  appliesTo: { kinds: ['post-text', 'image', 'video'] },
  run: ({ post }) => {
    if (post.channel !== 'facebook' && post.channel !== 'instagram') return { pass: true, reason: 'Not a Facebook or Instagram post.' }
    const video = post.format !== 'feed'
    const has = video ? Boolean(post.videoUrl) : (post.imageUrls || []).some(Boolean)
    if (has) return { pass: true, reason: video ? 'The video is attached.' : 'The image is attached.' }
    return {
      pass: false,
      measured: 'none',
      limit: video ? '1 video' : '1 image',
      reason: `This ${post.channel === 'facebook' ? 'Facebook' : 'Instagram'} post has no ${video ? 'video' : 'image'} yet.`,
      blocker: 'missing-asset',
    }
  },
  howToPass: 'I attach my image (from my gallery or my own upload, at the channel size) or my video (9:16 MP4) on Edit, then run preflight again.',
  manualFix: 'I pick an image from my gallery or upload my own on Edit (Instagram 1080x1350, Facebook 1080x1080; a Reel or video is a 1080x1920 MP4), then run preflight again.',
  // Every step needs a person: RCG has no image maker, so each records missing-asset (never a by-hand post).
  ladder: [
    { label: 'Pick my image from the RCG gallery', directives: [{ kind: 'image', set: { source: 'gallery' } }], blocker: 'missing-asset' },
    { label: 'Use my own upload at the channel size', directives: [{ kind: 'image', set: { source: 'upload' } }], blocker: 'missing-asset' },
    { label: 'Use my video (9:16 MP4) for a Short or Reel', directives: [{ kind: 'image', set: { source: 'video-upload' } }], blocker: 'missing-asset' },
  ],
}

type VoiceInput = { post: SocialPreflightPost }

/**
 * The RCG voice ladder (Rob 12/1): (1) we/our/us to I/my/me in code, the same repair as the RCG
 * blog; (2) a targeted rewrite, which RCG has no writer for (recorded as a missing generator
 * option); (3) drop the sentences that still say we, our or us, never emptying the caption.
 */
export async function applyRcgVoiceDirectives(input: VoiceInput, directives: readonly PreflightDirective[]): Promise<{ input: VoiceInput; unsupported: PreflightUnsupported[] }> {
  let post = { ...input.post }
  const unsupported: PreflightUnsupported[] = []
  for (const d of directives) {
    if (d.set.repair === 'first-person-singular') {
      post = { ...post, caption: toFirstPersonSingular(post.caption), title: post.title ? toFirstPersonSingular(post.title) : post.title }
    } else if (d.set.repair === 'drop-sentences') {
      const plural = (s: string) => findFirstPersonPlural(s).length > 0
      const kept = dropSentences(post.caption, plural)
      if (kept.trim()) post = { ...post, caption: kept, title: post.title && plural(post.title) ? dropSentences(post.title, plural) || post.title : post.title }
      else unsupported.push({ directive: d, reason: 'Dropping those sentences would leave no caption, so Rob rewrites it.', blocker: 'source-material' })
    } else if (d.kind === 'image') {
      unsupported.push({ directive: d, reason: 'RCG has no image maker or renderer; I pick my image from the gallery or upload my own.', blocker: 'missing-asset' })
    } else {
      unsupported.push({ directive: d, reason: 'RCG has no writer for a targeted rewrite; Rob edits the caption.', blocker: 'missing-generator-option' })
    }
  }
  return { input: { post }, unsupported }
}

export async function withRcgVoice(
  record: PreflightRecord,
  post: SocialPreflightPost,
  opts: { saveCaption?: (caption: string, before: string) => Promise<boolean>; caption?: string } = {},
): Promise<PreflightRecord> {
  const registry = createPreflightRegistry([rcgVoiceCheck, rcgMediaAttachedCheck])
  const target = { kind: record.target.kind, channel: record.target.channel }
  const run = await runPreflight(registry, { post }, target)
  if (run.pass) return { ...record, checks: [...record.checks, ...run.checks] }
  // PLAT-618 P3b: at Approve, the voice ladder runs (code repair first) and a fixed caption is saved.
  let voice: PreflightRecord
  if (opts.saveCaption) {
    const out = await preflightNow<VoiceInput>({
      itemId: post.id,
      input: { post },
      registry,
      target,
      apply: (i, d) => applyRcgVoiceDirectives(i, d),
      fingerprint: () => record.fingerprint,
      stage: 'approve',
    })
    const fixed = out.input.post.caption
    const saved = out.record.status === 'passed' && fixed !== post.caption ? await opts.saveCaption(fixed, opts.caption ?? post.caption).catch(() => false) : false
    if (saved) {
      return {
        ...record,
        checks: [...record.checks, ...run.checks],
        attempts: [...record.attempts, ...out.record.attempts.slice(1).map((a, i) => ({ ...a, n: record.attempts.length + i }))],
      }
    }
    // Not saved (the row changed, or the ladder could not fix it): the stored caption still fails.
    voice =
      out.record.status === 'needs_review'
        ? out.record
        : buildPreflightRecord({ registry, target, attempts: [{ n: 0, at: record.at, directives: [], steps: [], failures: run.failures }], checks: run.checks, pass: false, fingerprint: record.fingerprint })
  } else {
    voice = buildPreflightRecord({ registry, target, attempts: [{ n: 0, at: record.at, directives: [], steps: [], failures: run.failures }], checks: run.checks, pass: false, fingerprint: record.fingerprint })
  }
  const attempts = record.attempts.map((a, i) => (i === record.attempts.length - 1 ? { ...a, failures: [...a.failures, ...run.failures] } : a))
  return {
    ...record,
    status: 'needs_review',
    checks: [...record.checks, ...run.checks],
    attempts,
    review: [...record.review, ...voice.review],
    howToPass: [...record.howToPass, ...voice.howToPass],
  }
}

/** Plain refusal text: the three parts per failing check. */
export function rcgPreflightRefusal(record: PreflightRecord, p: RobSocialPostRow): string {
  return renderPreflightMarkdown(record, { id: p.id, title: p.caption.split('\n')[0] || p.id, brand: 'RCG', desk: 'Social' })
    .replace(/\*\*/g, '')
    .replace(/^### /gm, '')
}
