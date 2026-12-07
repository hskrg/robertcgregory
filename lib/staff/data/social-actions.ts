/**
 * RCG social desk actions (PLAT-577 R5), moved from the hskrg.com Referrals desk routes
 * (platform /api/staff/social-schedule, Rob workspace: create-draft, edit-draft, approve, cancel,
 * fill) with the same rules, on the rcg_staff role. PLAT-601's channel-format rules come from
 * @hskrg/rcg robFormatProblem. PLAT-581: the link can be a referral asset, robertcgregory.com or
 * none, and the YouTube title is its own field (70 max). PLAT-654: it is stored in the title field
 * (staff_social_posts.title through rcg.social_posts); until that column exists it is stored as the
 * first caption line, as before.
 *
 * Nothing here publishes. Approve schedules LinkedIn and YouTube for the platform cron's native
 * publisher. PLAT-559 (Rob 12/1): Facebook and Instagram go through RCG's Buffer login: Approve
 * schedules them and the platform cron hands them to Buffer (RCG Staff holds no Buffer key); the
 * PLAT-636 poll stores the live link. No direct Meta path and no by-hand card. TikTok goes to
 * Buffer too, but its approval stays on hskrg.com until that handoff moves (R6).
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
  isRobBufferNetwork,
  isRobCheckedNetwork,
  isRobReferralChannel,
  isRobUgcAsset,
  parseCompanyPosts,
  parseRobKit,
  parseRobMediaName,
  readImageCredit,
  robBufferConnectPrompt,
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
import { FILL_SKIP_LEDGER_MAX, fillSkipLedgerChanged, fillSkipState, fillSlotKey, nextFillSkipLedger, parseFillSkipLedger, partitionFillSlots, type FillSkipEntry } from '@hskrg/social/ai'
import { SOCIAL_SOURCE_EVENT, ownerUploadSourceStamp, prePublishCheck, youtubeCaptionTitleProblem, youtubeTitleBlocked } from '@hskrg/social'
import { rcgBufferLinkedNetworks } from './buffer'
import { recordRcgDeskEvent } from './desk-log'
import { rcgPreflight, rcgPreflightRefusal, type RcgPreflightFix } from './preflight'
import { RCG_WORKSPACE, type Query, type Row } from './query'
import {
  approveRobPost,
  cancelRobPost,
  connectedNetworks,
  getRobPost,
  insertRobDraft,
  listRobPosts,
  rcgHasTitleColumn,
  recordPostEvent,
  robAutoFixCount,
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
  /** PLAT-871 line 7: the picture was picked from my gallery; the RCG post it comes from. */
  galleryPostId?: string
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
  if (isRobBufferNetwork(network) && existing?.externalId.startsWith('buffer:')) {
    fail(`Buffer already holds this ${network === 'tiktok' ? 'TikTok' : network === 'facebook' ? 'Facebook' : 'Instagram'} post. Edit it on the hskrg.com Referrals desk, which takes it out of Buffer first, so there are never two copies.`, 409)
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
  // PLAT-871 line 7: a still picked from my gallery. Checked against RCG's own rows (the 90-day
  // rule on this channel); the credit that keeps its identity is built here, never taken from the browser.
  let galleryCredit = ''
  let galleryUnsplash: ReturnType<typeof readImageCredit> = null
  if (input.galleryPostId && input.mediaUrl) {
    if (format !== 'image') fail('My gallery holds pictures. Pick one for an image post, or upload the video.')
    const { RCG_GALLERY_POSTS_SQL, rcgGalleryPick } = await import('./gallery')
    const day = /^\d{4}-\d{2}-\d{2}$/.test(String(input.date || '')) ? `${input.date}T12:00:00Z` : ''
    const pick = rcgGalleryPick((await q(RCG_GALLERY_POSTS_SQL)).rows, { galleryPostId: String(input.galleryPostId), mediaUrl: String(input.mediaUrl), network, format, date: day, excludePostId: existing?.id })
    if (!pick.ok) fail(pick.error)
    else {
      galleryCredit = pick.imageCredit
      galleryUnsplash = pick.unsplash
    }
  }
  // An Unsplash still keeps its credit line on the caption (their terms), picked by hand or not.
  const credit = readImageCredit(input.credit) || galleryUnsplash
  const caption = withPhotoCredit(
    referralDraftCaption(text, { keepCaption: Boolean(input.keepCaption) || source === 'ugc', asset: asset || keptInvite }),
    credit,
    Boolean(input.addCredit) || Boolean(galleryUnsplash),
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
  // PLAT-946 (Rob 12/6, 8:26 PM): a video attached here is the owner's finished upload. Its source
  // type is stamped as a post event (no column), so the shared registry scopes the render-mark checks
  // and the production line (platform cron: preflight, Gemini, auto-approve) picks it up.
  const newUpload = Boolean(mediaUrl) && RCG_VIDEO.test(mediaUrl) && mediaUrl !== existing?.mediaUrls[0]
  const stampUpload = (postId: string) =>
    recordPostEvent(q, postId, SOCIAL_SOURCE_EVENT, actor, 'Owner upload: a finished video (nothing rendered).', { ...ownerUploadSourceStamp({ videoUrl: mediaUrl }) })

  if (existing) {
    const saved = await updateRobDraft(q, existing.id, {
      ...(formatChanged ? { format } : {}),
      caption,
      linkUrl: nextLink,
      mediaUrls,
      coverUrl,
      scheduledAt,
      contentSource: source,
      ...(galleryCredit ? { imageCredit: galleryCredit } : credit ? { imageCredit: JSON.stringify(credit) } : input.credit === null ? { imageCredit: '' } : {}),
      ...(mediaUrl !== existing.mediaUrls[0] ? { newMedia: true } : {}),
    })
    if (!saved) fail('That post changed while you were editing it. Reload and check it.', 409)
    if (newUpload) await stampUpload(existing.id)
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
    imageCredit: galleryCredit || (credit ? JSON.stringify(credit) : ''),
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
  if (newUpload) await stampUpload(row!.id)
  if (titleField) await setRobTitle(q, row!.id, youtubeTitle)
  return { id: row!.id, ...(capWarning ? { warning: capWarning } : {}) }
}

const RCG_VIDEO = /\.(mp4|mov|webm|m4v)(\?|$)/i
/** PLAT-946: an owner override is only offered after the production line's 3 retries, for every post type. */
export const RCG_OVERRIDE_AFTER_RETRIES = 3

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
  // PLAT-559: Facebook and Instagram go out only through my RCG Buffer login. Unlinked: connect it
  // in Buffer first. There is no by-hand fallback.
  if (p.network === 'facebook' || p.network === 'instagram') {
    const linked = await rcgBufferLinkedNetworks(q)
    if (!linked.has(p.network)) fail(robBufferConnectPrompt(p.network), 409)
    if (!p.mediaUrls[0]) fail(`Add my ${p.format === 'image' ? 'image' : 'video'} before approving (gallery or upload on Edit).`)
  }
  // PLAT-650: the preflight code steps (title cut at a word boundary, LinkedIn Short to a feed post,
  // next open day) run first. A post they changed is not approved in the same click: Rob checks it.
  if (isRobCheckedNetwork(p.network)) {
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
  if (isRobCheckedNetwork(p.network)) {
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
  if (isRobCheckedNetwork(p.network)) {
    // PLAT-609: Approve may fix an oversize YouTube thumbnail (the hook saves the new cover).
    const { rcgPreflightHooks, setRobCaption } = await import('./preflight-hooks')
    // PLAT-618 P3b: the voice ladder rewrites we/our/us as I/my/me in code and saves the caption.
    // Rob 12/6: the kit brand, measured media and the stored keyword (preflight-context.ts).
    const { rcgPreflightContext, rcgPreflightOptsFor } = await import('./preflight-context')
    const ctx = rcgPreflightOptsFor(await rcgPreflightContext(q, [p.id], { measure: 'full' }), p.id)
    const record = await rcgPreflight(p, await listRobPosts(q), { ...ctx, hooks: rcgPreflightHooks(q), saveCaption: (caption, before) => setRobCaption(q, p.id, caption, before) })
    if (record.status !== 'passed') {
      if (preflightOverride.length < 10) fail(`Preflight: ${rcgPreflightRefusal(record, p)}`)
      // PLAT-946 (Rob 12/6): EVERY post (video, image, text) gets the production line's 3 automatic
      // retries first (the platform cron, shared retry path). An override is only offered after them,
      // never counts as a pass, and is not an approve or a Publish now: it only records the owner's
      // reason. The platform run then files the board card FIRST and puts the post into the next
      // open slot (Gemini final QA still has to pass).
      const used = await robAutoFixCount(q, p.id)
      if (used < RCG_OVERRIDE_AFTER_RETRIES) {
        fail(`Preflight: ${rcgPreflightRefusal(record, p)} The automatic retries come first, and an override is only available after all ${RCG_OVERRIDE_AFTER_RETRIES} (${used} used so far). Nothing to do now; the production line keeps retrying.`, 409)
      }
      await recordPostEvent(q, p.id, 'preflight_override', actor, `${record.review.map((r) => r.checkId).join(', ')}: ${preflightOverride}`)
      fail('Override recorded. The platform files the override card first, then schedules this post into the next open slot (Gemini final QA still has to pass). An override never counts as a pass.', 409)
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
  // Rob 12/6: measured media, the kit brand and the primary-keyword gap-fill (one more automatic fix).
  const { rcgPreflightContext, rcgPreflightOptsFor } = await import('./preflight-context')
  const ctx = rcgPreflightOptsFor(await rcgPreflightContext(q, [p.id], { measure: 'full' }), p.id)
  const record = await rcgPreflight(p, await listRobPosts(q), {
    ...ctx,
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
  if (!isRobCheckedNetwork(p.network)) fail('TikTok goes out through Buffer; its preflight runs on the hskrg.com Referrals desk.')
  const r = await repairRobDraft(q, actor, p)
  return { status: r.record.status, changes: r.changes }
}

export async function cancelPost(q: Query, actor: string, id: string, note = ''): Promise<void> {
  const post = await getRobPost(q, id)
  if (!post) fail('That post is not in the RCG queue.')
  if (isRobBufferNetwork(post!.network) && post!.externalId.startsWith('buffer:')) {
    fail('Buffer holds this post. Cancel it on the hskrg.com Referrals desk, which takes it out of Buffer first.', 409)
  }
  if (!(await cancelRobPost(q, id))) fail('Only a scheduled, failed or draft post can be cancelled.')
  await recordPostEvent(q, id, 'cancelled', actor, note)
}

/** The bundled kits (the same copies hskrg.com uses when no local kit folder is set). */
function bundledKits(): Record<RobContentSource, RobKit> {
  return { referral: parseRobKit('referral', ROB_REFERRALS_KIT_MARKDOWN, 'bundled'), ugc: parseRobKit('ugc', ROB_UGC_KIT_MARKDOWN, 'bundled') }
}

/** PLAT-652 for RCG: the desk note that carries Fill's skip ledger (one per changed ledger). */
export const RCG_FILL_LEDGER_REQUEST = 'RCG Fill skip ledger (PLAT-652 backoff)'

/** The last saved Fill skip ledger, or [] (no note yet, or the view is not readable). */
export async function loadRcgFillLedger(q: Query): Promise<FillSkipEntry[]> {
  const r = await q(
    `select meta from rcg.desk_events where workspace_id = $1 and action = 'note' and request = $2 order by at desc limit 1`,
    [RCG_WORKSPACE, RCG_FILL_LEDGER_REQUEST],
  ).catch(() => ({ rows: [] as Row[] }))
  const meta = (r.rows[0]?.meta ?? {}) as { fillSkipLedger?: unknown }
  return parseFillSkipLedger(meta.fillSkipLedger)
}

type FillSlotRef = { network: string; format: string; date: string }
export const rcgFillSlotKey = (s: FillSlotRef) => fillSlotKey({ dayKey: s.date, channels: [s.network], kind: s.format })
/** What a media skip depends on: the connected channels (a maker or a new link retries at once). */
export const rcgFillSlotState = (connected: ReadonlySet<string>) => (s: FillSlotRef) => fillSkipState(s.network, s.format, [...connected].sort(), 'no-media-maker')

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
  // PLAT-559: Facebook and Instagram count only when linked on my RCG Buffer login. An unlinked one
  // is named with "connect in Buffer"; it is never planned as a by-hand post.
  const buffer = await rcgBufferLinkedNetworks(q)
  const connected = await connectedNetworks(q, { buffer })
  if ((opts.channel === 'facebook' || opts.channel === 'instagram') && !buffer.has(opts.channel)) fail(robBufferConnectPrompt(opts.channel), 409)
  const unlinked = (['facebook', 'instagram'] as const).filter((n) => !buffer.has(n) && (!opts.channel || n === opts.channel))
  // TikTok rides Buffer too, but RCG Fill leaves TikTok slots to hskrg.com until that handoff moves here (R6).
  const networks = ['linkedin', 'facebook', 'instagram', 'youtube'].filter((n) => connected.has(n))
    .filter((n) => !opts.channel || n === opts.channel)
  if (!networks.length) {
    const reason = ['No channel is connected on Accounts yet, so Fill has no slots. Nothing was written.', ...unlinked.map(robBufferConnectPrompt)].join(' ')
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
  // PLAT-631: no draft without its media. RCG has no media maker yet (PLAT-631 option C), so a
  // LinkedIn or YouTube slot is flagged by name, not written. PLAT-559: a Facebook or Instagram
  // draft is written and stays in review with my first-person how-to-pass (my gallery or upload).
  // PLAT-652: a slot flagged before is not tried (or logged) again until its state changes or a
  // day passes, so repeated Fill clicks never re-skip the same slots.
  const now = Date.now()
  const prevLedger = await loadRcgFillLedger(q)
  const stateOf = rcgFillSlotState(connected)
  const part = partitionFillSlots(planned.drafts, prevLedger, { now, keyOf: rcgFillSlotKey, stateOf })
  const media = await completeRobFillMedia(part.fresh, null, { keepWithoutMedia: (d) => d.network === 'facebook' || d.network === 'instagram' })
  const drafts = media.ready
  const skipped = [...planned.skipped, ...media.flagged]
  const nextLedger = nextFillSkipLedger(prevLedger, {
    now,
    attempted: part.fresh.map(rcgFillSlotKey),
    skips: media.flagged.map((f) => ({ k: rcgFillSlotKey(f.slot), c: 'no_video_maker' as const, s: stateOf(f.slot), a: now, d: f.reason.slice(0, 80) })),
    openKeys: new Set(planned.drafts.map(rcgFillSlotKey)),
  })
  if (fillSkipLedgerChanged(prevLedger, nextLedger)) {
    await recordRcgDeskEvent(q, {
      desk: 'referrals',
      action: 'note',
      outcome: 'info',
      brand: 'RCG',
      workspaceId: RCG_WORKSPACE,
      objectId: 'rcg-fill-ledger',
      actor,
      request: RCG_FILL_LEDGER_REQUEST,
      meta: { fillSkipLedger: nextLedger.slice(0, FILL_SKIP_LEDGER_MAX) },
    })
  }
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
      const saved = isRobCheckedNetwork(d.network) ? await getRobPost(q, row.id) : null
      if (saved) await repairRobDraft(q, actor, saved).catch(() => undefined)
    }
  }
  for (const input of robFillDeskInputs({ actor, mode: mode!, networks, drafted: drafts, skipped })) await recordRcgDeskEvent(q, input)
  const warnings = [...new Set([...drafts.map((d) => d.capWarning).filter(Boolean), ...unlinked.map(robBufferConnectPrompt)])]
  const waiting = part.waiting.map(({ slot }) => `${slot.date} ${slot.network} ${slot.format}: still missing media (flagged on an earlier Fill; tried again when a channel or maker changes, or after a day).`)
  return {
    drafted: written,
    skipped: skipped.length + waiting.length,
    flagged: [...media.flagged.map((f) => f.reason), ...waiting],
    skippedSlots: skipped.map((s) => ({ network: s.slot.network, format: s.slot.format, scheduledAt: s.slot.scheduledAt, reason: s.reason })),
    ...(warnings.length ? { warning: warnings.join('\n') } : {}),
  }
}
