/**
 * PLAT-618: RCG preflight. RCG posts live in the platform's staff_social_posts table (rcg view),
 * which has no ai_meta column, so the record is computed from the row whenever the desk loads or
 * approves (pure checks, no network, no paid call) instead of being stored. Approve refuses a
 * failing post; RCG Staff is owners only, so an owner can pass it with a written reason, which is
 * logged as a post event (who, when, why) next to the approval.
 * PLAT-609: the YouTube thumbnail size is read from the RCG media name (it records the bytes), so the
 * 2 MB check runs without a network call. At Approve, when that is the only failing check, preflight
 * retries the recompress / resize ladder and the hook saves the smaller JPEG as the row's cover.
 */
import { parseRobMediaName, robMediaNameFromUrl, robNativePost, type RobSocialPostRow } from '@hskrg/rcg'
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
  type PreflightRecord,
  type SocialGeneratorHooks,
  type SocialPreflightPost,
  type SocialPreflightSibling,
} from '@hskrg/social'

const VIDEO = /\.(mp4|mov|webm)(\?|$)/i

/** The row as a @hskrg/social preflight post: exactly what the native publisher would send. */
export function rcgPreflightPost(p: RobSocialPostRow): SocialPreflightPost {
  const n = robNativePost(p)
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
    aiMeta: n.thumbnailUrl ? { thumbnailUrl: n.thumbnailUrl } : {},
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
 * Check one RCG row. No retries, except the YouTube thumbnail ladder when `hooks` (Approve) is
 * given and the thumbnail is the only failing check.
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
  const post = rcgPreflightPost(p)
  const thumbnailBytes = post.channel === 'youtube' ? rcgThumbnailBytes(String(post.aiMeta?.thumbnailUrl || '')) : undefined
  const base = {
    post,
    stage: 'approve' as const,
    brand: { timeZone: 'America/New_York', homeUrl: 'https://robertcgregory.com' },
    siblings,
    ...(thumbnailBytes !== undefined ? { facts: { thumbnailBytes } } : {}),
  }
  const out = await preflightSocialPost({ ...base, retry: false })
  const record = opts.hooks && rcgOnlyThumbnailFails(out.record) ? (await preflightSocialPost({ ...base, retry: true, hooks: opts.hooks })).record : out.record
  return withRcgVoice(record, post, opts.saveCaption ? { saveCaption: opts.saveCaption, caption: p.caption } : {})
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
  const registry = createPreflightRegistry([rcgVoiceCheck])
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
