/**
 * RCG social desk actions (PLAT-577 R5), moved from the hskrg.com Referrals desk routes
 * (platform /api/staff/social-schedule, Rob workspace: create-draft, edit-draft, approve, cancel,
 * fill) with the same rules, on the rcg_staff role. PLAT-601's channel-format rules come from
 * @hskrg/rcg robFormatProblem. PLAT-581: the link can be a referral asset, robertcgregory.com or
 * none, and the YouTube title is its own field (70 max). PLAT-654: it is stored in the title field
 * (staff_social_posts.title through rcg.social_posts); until that column exists it is stored as the
 * first caption line, as before.
 *
 * Nothing here publishes. Approve schedules LinkedIn, YouTube, Facebook and Instagram for the
 * platform cron's native publisher. TikTok goes to Buffer, whose key RCG Staff does not hold, so
 * TikTok approval stays on hskrg.com until that handoff moves (R6).
 */
import {
  COMPANY_POSTS_MARKDOWN,
  ROB_FILL_DEFAULT_UGC_PERCENT,
  ROB_FILL_DEFAULT_WEEKS,
  ROB_REFERRAL_ASSETS,
  ROB_REFERRALS_KIT_MARKDOWN,
  ROB_REFERRALS_VOICE_ID,
  ROB_REFERRALS_VOICE_NAME,
  ROB_UGC_KIT_MARKDOWN,
  checkRobSchedule,
  completeRobFillMedia,
  isRobNativeNetwork,
  isRobReferralChannel,
  isRobUgcAsset,
  parseCompanyPosts,
  parseRobKit,
  parseRobMediaName,
  readImageCredit,
  referralDraftCaption,
  referralLink,
  robAttachedMediaProblem,
  robCapState,
  robCapWarning,
  robCoverProblem,
  robFill,
  robFillBlockedInput,
  robFillDeskInputs,
  robFormatProblem,
  robMediaNameFromUrl,
  robMediaProblem,
  robNativePost,
  robPostSource,
  robReferralsDeskInput,
  robYoutubeTitle,
  robSourceCopyProblems,
  withPhotoCredit,
  type RobContentSource,
  type RobFillMode,
  type RobKit,
  type RobReferralAssetId,
  type RobReferralFormat,
  type RobSocialPostRow,
} from '@hskrg/rcg'
import { prePublishCheck, youtubeCaptionTitleProblem, youtubeTitleBlocked } from '@hskrg/social'
import { recordRcgDeskEvent } from './desk-log'
import { rcgPreflight, rcgPreflightRefusal, type RcgPreflightFix } from './preflight'
import type { Query } from './query'
import {
  approveRobPost,
  cancelRobPost,
  connectedNetworks,
  getRobPost,
  insertRobDraft,
  listRobPosts,
  rcgHasTitleColumn,
  recordPostEvent,
  setRobTitle,
  updateRobDraft,
} from './social'

export class SocialActionError extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message)
  }
}
const fail = (message: string, status = 400): never => {
  throw new SocialActionError(message, status)
}

/** PLAT-581: the Write form's Link choices besides the referral assets. */
export const RCG_SITE_LINK = 'https://robertcgregory.com'
export const RCG_LINK_CHOICES = ['site', 'none'] as const
/** YouTube titles: 70 characters max (PLAT-563), now a separate field on Write (PLAT-581). */
export const RCG_YOUTUBE_TITLE_MAX = 70

export type WriteInput = {
  postId?: string
  network?: string
  format?: string
  /** A referral asset id, 'site' (robertcgregory.com), 'none', or empty to keep the current link on edit. */
  link?: string
  roleId?: string
  /** YouTube only: the title (the title field; the first caption line before that column exists). */
  title?: string
  caption?: string
  keepCaption?: boolean
  date?: string
  time?: string
  mediaUrl?: string
  coverUrl?: string
  credit?: unknown
  addCredit?: boolean
}

/** Media must be a file Staff stored (conformed) and actually in storage. */
export type MediaExists = (name: string) => Promise<boolean>

async function mediaProblem(url: string, check: (info: NonNullable<ReturnType<typeof parseRobMediaName>>) => string | null, exists: MediaExists) {
  const name = robMediaNameFromUrl(url)
  const info = name ? parseRobMediaName(name) : null
  if (!name || !info) return 'Upload the file on this form.'
  return check(info) || ((await exists(name)) ? null : 'The uploaded file was not found. Choose it again.')
}

/** The YouTube title box and the body become one caption, title first (PLAT-581). */
export function composeYoutubeCaption(title: string, body: string): string {
  const t = title.replace(/\s+/g, ' ').trim()
  const b = body.replace(/^\s+/, '')
  return t ? (b ? `${t}\n${b}` : t) : b
}

/** Create or edit a draft. Returns the row id and an optional cap warning. */
export async function writeDraft(q: Query, actor: string, input: WriteInput, exists: MediaExists): Promise<{ id: string; warning?: string }> {
  const existing = input.postId ? await getRobPost(q, input.postId) : null
  if (input.postId) {
    const fixable = existing?.status === 'failed' && !existing.publishedAt
    if (!existing || (existing.status !== 'held' && existing.status !== 'scheduled' && !fixable)) {
      fail('Only a draft, an approved post that has not gone out, or a failed post can be edited.')
    }
  }
  const network = String(existing?.network || input.network || '')
  const format = String(input.format || existing?.format || '') as RobReferralFormat
  const formatChanged = Boolean(existing && format !== existing.format)
  if (!isRobReferralChannel(network)) fail('Pick an RCG channel.')
  const formatProblem = robFormatProblem(network, format)
  if (formatProblem) fail(formatProblem)
  if (network === 'tiktok' && existing?.externalId.startsWith('buffer:')) {
    fail('Buffer already holds this TikTok post. Edit it on the hskrg.com Referrals desk until the Buffer handoff moves here.', 409)
  }

  const link = String(input.link || '')
  const isAsset = link in ROB_REFERRAL_ASSETS
  if (!link && !existing) fail('Pick a link: a referral link, robertcgregory.com, or None.')
  if (link && !isAsset && !(RCG_LINK_CHOICES as readonly string[]).includes(link)) fail('Pick a link: a referral link, robertcgregory.com, or None.')
  const asset = isAsset ? (link as RobReferralAssetId) : undefined
  const keptInvite = Object.entries(ROB_REFERRAL_ASSETS).find(([id, spec]) => isRobUgcAsset(id) && spec.url === existing?.linkUrl)?.[0]
  // A creator invite makes the post UGC; robertcgregory.com, None or a kept link keep the source.
  const source: RobContentSource = asset ? (isRobUgcAsset(asset) ? 'ugc' : 'referral') : existing ? robPostSource(existing) : 'referral'

  let text = String(input.caption || '')
  // PLAT-654: the title is its own field once the column exists; the caption is then the body only.
  const titleField = network === 'youtube' && (await rcgHasTitleColumn(q))
  let youtubeTitle = ''
  if (network === 'youtube') {
    youtubeTitle = String(input.title ?? '').replace(/\s+/g, ' ').trim()
    if (!youtubeTitle) fail('Add the YouTube title.')
    if (youtubeTitle.length > RCG_YOUTUBE_TITLE_MAX) fail(`The YouTube title is ${youtubeTitle.length} characters. Keep it to ${RCG_YOUTUBE_TITLE_MAX}.`)
    if (titleField) {
      const blocked = youtubeTitleBlocked(youtubeTitle)
      if (blocked) fail(`${blocked} Change the YouTube title.`)
    } else text = composeYoutubeCaption(youtubeTitle, text)
  }
  const credit = readImageCredit(input.credit)
  const caption = withPhotoCredit(
    referralDraftCaption(text, { keepCaption: Boolean(input.keepCaption) || source === 'ugc', asset: asset || keptInvite }),
    credit,
    Boolean(input.addCredit),
  )
  const nextLink = asset
    ? referralLink({ asset, channel: network, roleId: input.roleId })
    : link === 'site'
      ? RCG_SITE_LINK
      : link === 'none'
        ? ''
        : existing!.linkUrl
  const problems = robSourceCopyProblems(caption, { source, linkUrl: nextLink })
  if (problems.length) fail(problems[0])
  if (network === 'youtube' && !titleField) {
    const titleProblem = youtubeCaptionTitleProblem(caption)
    if (titleProblem) fail(titleProblem)
  }
  const schedule = checkRobSchedule({ date: String(input.date || ''), time: String(input.time || ''), format })
  if (!schedule.ok) fail(schedule.error)
  const scheduledAt = (schedule as { scheduledAt: string }).scheduledAt
  const posts = await listRobPosts(q)
  const capWarning = robCapWarning(robCapState({ network, format, at: scheduledAt, posts, excludeId: existing?.id }))

  const mediaUrl = String(input.mediaUrl || '')
  if (mediaUrl && (mediaUrl !== existing?.mediaUrls[0] || formatChanged)) {
    const problem = await mediaProblem(mediaUrl, (info) => robMediaProblem(network, format, info), exists)
    if (problem) fail(problem)
  }
  const coverUrl = String(input.coverUrl || '')
  if (coverUrl && (coverUrl !== existing?.coverUrl || formatChanged)) {
    const problem = await mediaProblem(coverUrl, (info) => robCoverProblem(format, info), exists)
    if (problem) fail(problem)
  }
  const mediaUrls = mediaUrl ? [mediaUrl] : []

  if (existing) {
    const saved = await updateRobDraft(q, existing.id, {
      ...(formatChanged ? { format } : {}),
      caption,
      linkUrl: nextLink,
      mediaUrls,
      coverUrl,
      scheduledAt,
      contentSource: source,
      ...(credit ? { imageCredit: JSON.stringify(credit) } : input.credit === null ? { imageCredit: '' } : {}),
    })
    if (!saved) fail('That post changed while you were editing it. Reload and check it.', 409)
    if (titleField) await setRobTitle(q, existing.id, youtubeTitle)
    await recordRcgDeskEvent(
      q,
      robReferralsDeskInput('drafted', { id: existing.id, network, scheduledAt }, { actor, request: `Edited ${network} ${format} draft for ${scheduledAt} (back to draft)` }),
    )
    await recordPostEvent(q, existing.id, 'edited', actor)
    return { id: existing.id, ...(capWarning ? { warning: capWarning } : {}) }
  }
  const sourceRef = `rob-${network}-${Date.now()}`
  const row = await insertRobDraft(q, actor, {
    network,
    format,
    caption,
    linkUrl: nextLink,
    mediaUrls,
    coverUrl,
    scheduledAt,
    imageCredit: credit ? JSON.stringify(credit) : '',
    contentSource: source,
    holdReason: `Draft until Rob approves. Narration voice ${ROB_REFERRALS_VOICE_NAME} (${ROB_REFERRALS_VOICE_ID}).`,
    sourceRef,
  })
  await recordRcgDeskEvent(
    q,
    robReferralsDeskInput(row ? 'drafted' : 'skipped', { id: sourceRef, network, scheduledAt }, {
      actor,
      of: 'drafted',
      request: `New ${network} ${format} draft for ${scheduledAt}`,
      reason: row ? undefined : 'The draft was not written (a post with the same source already exists).',
    }),
  )
  if (!row) fail('The draft was not written. Reload and try again.', 409)
  if (titleField) await setRobTitle(q, row!.id, youtubeTitle)
  return { id: row!.id, ...(capWarning ? { warning: capWarning } : {}) }
}

/** Approve a held draft. Same checks as hskrg.com; the platform cron publishes when it is due. */
export async function approvePost(
  q: Query,
  actor: string,
  id: string,
  note: string,
  opts: { preflightOverride?: string } = {},
): Promise<{ warning?: string }> {
  const post = await getRobPost(q, id)
  if (!post || post.status !== 'held') fail('Only a draft can be approved.')
  const p = post as RobSocialPostRow
  if (p.network === 'tiktok') {
    fail('TikTok goes out through Buffer. Approve TikTok on the hskrg.com Referrals desk until the Buffer handoff moves to RCG Staff.')
  }
  if (!note.trim()) fail('Add a review note before approving.')
  // PLAT-650: the preflight code steps (title cut at a word boundary, LinkedIn Short to a feed post,
  // next open day) run first. A post they changed is not approved in the same click: Rob checks it.
  if (isRobNativeNetwork(p.network)) {
    const fixed = await repairRobDraft(q, actor, p)
    if (fixed.fix) fail(`Preflight fixed this post in code: ${fixed.changes.join('; ')}. Check it, then Approve again.`, 409)
  }
  const problems = robSourceCopyProblems(p.caption, { source: robPostSource(p), linkUrl: p.linkUrl })
  if (problems.length) fail(problems[0])
  const formatProblem = robFormatProblem(p.network, p.format)
  if (formatProblem) fail(`Held: ${formatProblem}`)
  if (p.network === 'youtube') {
    const titleProblem = rcgYoutubeTitleProblem(p)
    if (titleProblem) fail(`Held: ${titleProblem}`)
  }
  if (isRobNativeNetwork(p.network)) {
    const check = prePublishCheck(robNativePost(p), { stage: 'approve' })
    if (!check.ok) fail(check.reason)
  }
  if (Date.parse(p.scheduledAt) <= Date.now()) fail('The scheduled time has passed. Edit the date and time first.')
  if (p.network === 'youtube' && !p.mediaUrls[0]) fail('Add the video before approving.')
  const mediaIssue = robAttachedMediaProblem(p)
  if (mediaIssue) fail(mediaIssue)
  // PLAT-618: preflight (pure checks on what the native publisher would send). A failing post is
  // refused with why it failed, why it can't pass automatically and what it takes to pass. RCG
  // Staff is owners only, so an owner may pass it with a written reason, logged as a post event.
  const preflightOverride = String(opts.preflightOverride || '').trim()
  if (isRobNativeNetwork(p.network)) {
    // PLAT-609: Approve may fix an oversize YouTube thumbnail (the hook saves the new cover).
    const { rcgPreflightHooks, setRobCaption } = await import('./preflight-hooks')
    // PLAT-618 P3b: the voice ladder rewrites we/our/us as I/my/me in code and saves the caption.
    const record = await rcgPreflight(p, await listRobPosts(q), { hooks: rcgPreflightHooks(q), saveCaption: (caption, before) => setRobCaption(q, p.id, caption, before) })
    if (record.status !== 'passed') {
      if (preflightOverride.length < 10) fail(`Preflight: ${rcgPreflightRefusal(record, p)}`)
      await recordPostEvent(q, p.id, 'preflight_override', actor, `${record.review.map((r) => r.checkId).join(', ')}: ${preflightOverride}`)
    }
  }
  if (!(await approveRobPost(q, p.id, actor, note.trim()))) fail('That draft changed while you were approving it. Reload and try again.', 409)
  await recordRcgDeskEvent(q, robReferralsDeskInput('approved', p, { actor, request: `Approved by ${actor}: ${note.trim().slice(0, 300)}` }))
  await recordRcgDeskEvent(q, robReferralsDeskInput('scheduled', p, { actor }))
  await recordPostEvent(q, p.id, 'approved', actor, note)
  const capWarning = robCapWarning(robCapState({ network: p.network, format: p.format, at: p.scheduledAt, posts: await listRobPosts(q), excludeId: p.id }))
  return capWarning ? { warning: capWarning } : {}
}

/** PLAT-654: the YouTube title problem for Approve (the title field, or a short first caption line on older rows). */
export function rcgYoutubeTitleProblem(p: RobSocialPostRow): string | null {
  const title = robYoutubeTitle(p)
  if (!title) return 'YouTube needs a title. Set it in the YouTube title box (Run preflight again suggests one from the first sentence).'
  if (title.length > RCG_YOUTUBE_TITLE_MAX) return `YouTube title is over ${RCG_YOUTUBE_TITLE_MAX} characters (${title.length}). Shorten the YouTube title.`
  const blocked = youtubeTitleBlocked(title)
  return blocked ? `${blocked} Change the YouTube title.` : null
}

/** What a preflight code repair changed on the row, in plain words. */
export function describeRcgFix(before: RobSocialPostRow, fix: RcgPreflightFix): string[] {
  const out: string[] = []
  if (fix.format !== before.format) out.push(`format ${before.format} to ${fix.format}`)
  if (fix.title !== String(before.title || '')) out.push(`YouTube title set to "${fix.title}" (${fix.title.length} characters; caption unchanged)`)
  if (fix.caption !== before.caption) out.push('caption repaired')
  if (Date.parse(fix.scheduledAt) !== Date.parse(before.scheduledAt)) out.push(`moved to ${fix.scheduledAt.slice(0, 10)}, the next open day on ${before.network}`)
  return out
}

/**
 * PLAT-650: run preflight on a held native draft with the code-only ladder steps and save the fix
 * on the row (only while it is still the same held draft). RCG has no generator, so the steps that
 * need one are skipped and recorded as a missing generator option. Logged as a post event.
 */
export async function repairRobDraft(
  q: Query,
  actor: string,
  p: RobSocialPostRow,
): Promise<{ record: Awaited<ReturnType<typeof rcgPreflight>>; fix: RcgPreflightFix | null; changes: string[] }> {
  const { setRobPreflightFix } = await import('./preflight-hooks')
  const withTitle = p.network === 'youtube' && (await rcgHasTitleColumn(q))
  let saved: RcgPreflightFix | null = null
  const record = await rcgPreflight(p, await listRobPosts(q), {
    saveFix: async (fix, before) => {
      const ok = await setRobPreflightFix(q, before.id, fix, { ...before, title: String(before.title || '') }, { withTitle })
      if (ok) saved = fix
      return ok
    },
  })
  const fix = saved as RcgPreflightFix | null
  const changes = fix ? describeRcgFix(p, fix) : []
  // PLAT-654: the event keeps the before and after, so any code fix can be put back exactly.
  if (fix) {
    await recordPostEvent(q, p.id, 'preflight_fix', actor, changes.join('; '), {
      before: { caption: p.caption, title: String(p.title || ''), format: p.format, scheduledAt: p.scheduledAt },
      after: fix,
    })
  }
  return { record, fix, changes }
}

/** PLAT-650: Run preflight again on one post (the desk's button). Never approves or publishes. */
export async function runPostPreflight(q: Query, actor: string, id: string): Promise<{ status: string; changes: string[] }> {
  const post = await getRobPost(q, id)
  if (!post) fail('That post is not in the RCG queue.', 404)
  const p = post as RobSocialPostRow
  if (p.status !== 'held') fail('Only a draft runs preflight here. Approved posts were checked at Approve.')
  if (!isRobNativeNetwork(p.network)) fail('TikTok goes out through Buffer; its preflight runs on the hskrg.com Referrals desk.')
  const r = await repairRobDraft(q, actor, p)
  return { status: r.record.status, changes: r.changes }
}

export async function cancelPost(q: Query, actor: string, id: string, note = ''): Promise<void> {
  const post = await getRobPost(q, id)
  if (!post) fail('That post is not in the RCG queue.')
  if (post!.network === 'tiktok' && post!.externalId.startsWith('buffer:')) {
    fail('Buffer holds this TikTok post. Cancel it on the hskrg.com Referrals desk until the Buffer handoff moves here.', 409)
  }
  if (!(await cancelRobPost(q, id))) fail('Only a scheduled, failed or draft post can be cancelled.')
  await recordPostEvent(q, id, 'cancelled', actor, note)
}

/** The bundled kits (the same copies hskrg.com uses when no local kit folder is set). */
function bundledKits(): Record<RobContentSource, RobKit> {
  return { referral: parseRobKit('referral', ROB_REFERRALS_KIT_MARKDOWN, 'bundled'), ugc: parseRobKit('ugc', ROB_UGC_KIT_MARKDOWN, 'bundled') }
}

/** Fill writes HELD drafts into open slots on the connected channels. It never approves or publishes. */
export async function fillDrafts(
  q: Query,
  actor: string,
  opts: { mode?: string; ugcPercent?: number; weeks?: number; channel?: string },
): Promise<{
  drafted: number
  skipped: number
  flagged: string[]
  skippedSlots: { network: string; format: string; scheduledAt: string; reason: string }[]
  warning?: string
}> {
  const raw = String(opts.mode || 'mix').toLowerCase()
  const mode = (raw === 'referral' || raw === 'ugc' || raw === 'mix' ? raw : null) as RobFillMode | null
  if (!mode) fail('Pick a content source: Referrals, UGC, or Mix.')
  const ugcPercent = opts.ugcPercent == null ? ROB_FILL_DEFAULT_UGC_PERCENT : Number(opts.ugcPercent)
  if (mode === 'mix' && !(Number.isFinite(ugcPercent) && ugcPercent >= 0 && ugcPercent <= 100)) fail('Mix needs a UGC share from 0 to 100 percent.')
  const weeks = opts.weeks == null ? ROB_FILL_DEFAULT_WEEKS : Number(opts.weeks)
  if (!Number.isInteger(weeks) || weeks < 1 || weeks > 4) fail('Fill 1 to 4 weeks.')
  const connected = await connectedNetworks(q)
  // TikTok rides Buffer, whose connection RCG Staff cannot read, so RCG Fill leaves TikTok slots to
  // hskrg.com until the Buffer handoff moves here (R6).
  const networks = ['linkedin', 'facebook', 'instagram', 'youtube'].filter((n) => connected.has(n))
    .filter((n) => !opts.channel || n === opts.channel)
  if (!networks.length) {
    const reason = 'No channel is connected on Accounts yet, so Fill has no slots. Nothing was written.'
    await recordRcgDeskEvent(q, robFillBlockedInput({ actor, mode: mode!, reason }))
    fail(reason)
  }
  const posts = await listRobPosts(q)
  const planned = robFill({
    mode: mode!,
    ugcPercent,
    weeks,
    networks,
    posts,
    kits: bundledKits(),
    companyPosts: parseCompanyPosts(COMPANY_POSTS_MARKDOWN),
  })
  // PLAT-631: no draft without its media. Each slot gets up to 3 media tries; one still missing
  // its image, video or Rob's voice is flagged by name (desk log + the Fill message), not written.
  // RCG has no media maker yet, so every slot is flagged until one is wired.
  const media = await completeRobFillMedia(planned.drafts, null)
  const drafts = media.ready
  const skipped = [...planned.skipped, ...media.flagged]
  let written = 0
  for (const d of drafts) {
    const row = await insertRobDraft(q, actor, {
      network: d.network,
      format: d.format,
      caption: d.caption,
      linkUrl: d.linkUrl,
      mediaUrls: d.media.mediaUrls,
      coverUrl: d.media.coverUrl || '',
      scheduledAt: d.scheduledAt,
      imageCredit: '',
      contentSource: d.source,
      holdReason: d.holdReason,
      sourceRef: d.sourceRef,
    })
    if (row) {
      written++
      // PLAT-650: the preflight code steps run on each new draft (no generator; nothing is approved).
      const saved = isRobNativeNetwork(d.network) ? await getRobPost(q, row.id) : null
      if (saved) await repairRobDraft(q, actor, saved).catch(() => undefined)
    }
  }
  for (const input of robFillDeskInputs({ actor, mode: mode!, networks, drafted: drafts, skipped })) await recordRcgDeskEvent(q, input)
  const warnings = [...new Set(drafts.map((d) => d.capWarning).filter(Boolean))]
  return {
    drafted: written,
    skipped: skipped.length,
    flagged: media.flagged.map((f) => f.reason),
    skippedSlots: skipped.map((s) => ({ network: s.slot.network, format: s.slot.format, scheduledAt: s.slot.scheduledAt, reason: s.reason })),
    ...(warnings.length ? { warning: warnings.join('\n') } : {}),
  }
}
