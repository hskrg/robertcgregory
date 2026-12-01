/**
 * PLAT-539: the By hand preflight. Every draft is checked before Rob can approve it, and again when
 * the desk loads. Pure checks: no network, no paid call, nothing posts.
 *
 * Reused from the PLAT-618 writing preflight (@hskrg/preflight, through @hskrg/social):
 * - writing.dashes (no em or en dashes)
 * - writing.first-person-singular (RCG voice: I, my, me; never we, our or us)
 * - writing.merge-tags (no {tag} left in the copy)
 *
 * The By hand checks (community.*), each with an id, a version, a plain howToPass and a 3-step
 * ladder of different fixes:
 * - community.disclosure: a draft with a link, or one that names a program, carries the disclosure.
 * - community.referral-copy: no bonus amounts, no income or job promises, no "get hired".
 * - community.no-dm-offers: never "DM me for the link" in a public thread.
 * - community.saved-links: the only link is one from the /go map or a saved per-job link.
 * - community.link-allowed: the community's rules (or the conservative default) allow the link.
 * - community.value-first: where self-promotion is banned, limited or not checked, the draft leads
 *   with value and has no sign-up pitch.
 * - community.weekly-cap: the community's weekly cap is not used up.
 *
 * "Fix in code" runs the retry engine with code-only repairs (dashes, voice, disclosure, dropping
 * the sentences that break a rule, value-only). Steps that need a writer, or Rob, are recorded as
 * skipped with why, and the review says what it takes to pass.
 */
import {
  ROB_REFERRALS_DISCLOSURE,
  ROB_REFERRALS_PROGRAM_DISCLOSURE,
  ROB_REFERRALS_UGC_DISCLOSURE,
  ROB_REFERRALS_UGC_DISCLOSURE_SHORT,
  referralCopyRules,
} from '@hskrg/rcg'
import {
  createPreflightRegistry,
  dropSentences,
  findFirstPersonPlural,
  replaceWritingDashes,
  runPreflight,
  runPreflightWithRetries,
  toFirstPersonSingular,
  writingPreflightChecks,
  type PreflightCheck,
  type PreflightDirective,
  type PreflightFailure,
  type PreflightLadderStep,
  type PreflightRecord,
  type PreflightUnsupported,
  type WritingPreflightInput,
} from '@hskrg/social'
import { effectiveRules, postedThisWeek, type Community, type CommunityDraft, type EffectiveRules } from './catalog'
import {
  copyReadyText,
  disclosureFor,
  draftLinkMissing,
  draftProgram,
  PROGRAM_NAME,
  resolveDraftLink,
  type CommunityLink,
  type CommunityLinkContext,
} from './links'

export const COMMUNITY_CHANNEL = 'community'
export const COMMUNITY_TARGET = { kind: 'post-text' as const, channel: COMMUNITY_CHANNEL }

/** The writing checks the By hand desk runs (the rest are email-only). */
export const COMMUNITY_WRITING_CHECKS = ['writing.dashes', 'writing.first-person-singular', 'writing.merge-tags'] as const

export type CommunityPreflightInput = WritingPreflightInput & {
  community: Community
  rules: EffectiveRules
  /** The draft as Rob wrote it (body without the link line). */
  post: Pick<CommunityDraft, 'id' | 'postType' | 'title' | 'body' | 'linkKind' | 'linkRef'>
  link: CommunityLink | null
  /** The draft names a link that is not in the /go map or the saved links. */
  linkMissing: boolean
  program: string
  postedThisWeek: number
}

export function buildCommunityInput(opts: {
  community: Community
  draft: CommunityInputDraft
  ctx: CommunityLinkContext
  drafts?: readonly Pick<CommunityDraft, 'communityId' | 'status' | 'postedAt'>[]
  now?: Date
}): CommunityPreflightInput {
  const now = opts.now ?? new Date()
  const d = opts.draft
  const link = resolveDraftLink(d, opts.ctx)
  return {
    draft: { id: d.id, title: d.title, subject: d.title, body: copyReadyText(d.body, link) },
    stage: 'send',
    compliance: { senderName: 'Rob Gregory' },
    brand: { voice: 'i', dashes: true },
    community: opts.community,
    rules: effectiveRules(opts.community, now),
    post: { id: d.id, postType: d.postType, title: d.title, body: d.body, linkKind: d.linkKind, linkRef: d.linkRef },
    link,
    linkMissing: draftLinkMissing(d, opts.ctx),
    program: draftProgram(`${d.title}\n${d.body}`, link),
    postedThisWeek: postedThisWeek(opts.drafts || [], opts.community.id, now),
  }
}

type CommunityInputDraft = Pick<CommunityDraft, 'id' | 'postType' | 'title' | 'body' | 'linkKind' | 'linkRef'>

// ---------------------------------------------------------------------------------------------
// Text rules
// ---------------------------------------------------------------------------------------------

const DM_OFFER =
  /\b(dm|pm|message|msg|inbox|text|chat with) me\b|\bsend me an? (dm|pm|message|chat)\b|\b(dms?|pms?) (are )?open\b|\b(dm|pm) (for|if)\b|\bhit me up\b/i

const CTA =
  /\b(sign up|signup|join (through|via|with|using) my|use my (link|code|referral)|my (referral|invite) (link|code)|apply (here|now|through|via)|click (here|the link|my link)|register (here|now)|link (below|in (my )?bio))\b/i

const EXTRA_PROMISES = /\b(guarantee[sd]?|guaranteed|easy money|get rich|quit your job|you will be hired|you'll be hired|hired (fast|today|in \d+))\b/i

const URL_IN_TEXT = /\bhttps?:\/\/[^\s<>"')\]]+|\bwww\.[a-z0-9-]+\.[a-z]{2,}[^\s]*/gi

/** Sentences breaking the referral copy rules. */
export function referralCopyHits(text: string): string[] {
  const out = [...referralCopyRules(text)]
  if (EXTRA_PROMISES.test(text)) out.push('No promises (guaranteed, easy money, you will be hired).')
  return out
}

const breaksCopyRules = (s: string) => referralCopyRules(s).some((h) => !/dash/i.test(h)) || EXTRA_PROMISES.test(s)

/** The text with the known disclosure lines taken out (they say "my referral link" on purpose). */
export function withoutDisclosures(text: string): string {
  let out = String(text || '')
  for (const line of [ROB_REFERRALS_DISCLOSURE, ROB_REFERRALS_PROGRAM_DISCLOSURE, ROB_REFERRALS_UGC_DISCLOSURE, ROB_REFERRALS_UGC_DISCLOSURE_SHORT]) out = out.split(line).join(' ')
  return out
}

function words(text: string): number {
  return (String(text || '').match(/[\p{L}\p{N}']+/gu) || []).length
}

function firstSentence(text: string): string {
  return String(text || '').trim().split(/(?<=[.!?])\s+|\n+/)[0] || ''
}

/** Words of value the draft needs where self-promotion is limited or not checked. */
export const VALUE_FIRST_MIN_WORDS: Record<CommunityDraft['postType'], number> = { post: 60, comment: 25, megathread_comment: 0 }

// ---------------------------------------------------------------------------------------------
// Checks
// ---------------------------------------------------------------------------------------------

const d = (kind: PreflightDirective['kind'], set: PreflightDirective['set']): PreflightDirective => ({ kind, set })
const step = (label: string, directives: PreflightDirective[], blocker: PreflightLadderStep['blocker']): PreflightLadderStep => ({ label, directives, blocker })
const pass = (reason = 'Passed.') => ({ pass: true, reason })

export const COMMUNITY_DIRECTIVE = {
  appendDisclosure: d('text', { repair: 'append-disclosure' }),
  replaceDisclosure: d('text', { repair: 'replace-disclosure' }),
  drop: (target: string) => d('text', { repair: 'drop-sentences', target }),
  rewrite: (target: string) => d('text', { repair: 'rewrite', target }),
  hold: (why: string) => d('publish', { hold: why }),
  stripTypedLinks: d('link', { repair: 'strip-typed-links' }),
  clearMissingLink: d('link', { repair: 'clear-missing-link' }),
  valueOnly: d('link', { repair: 'value-only' }),
  megathread: d('post', { placement: 'megathread' }),
  skipCommunity: d('post', { skip: 'community' }),
  nextWeek: d('schedule', { defer: 'next-week' }),
  skipThisWeek: d('publish', { skip: 'this-week' }),
} as const

const appliesTo = { kinds: ['post-text'] as const, channels: [COMMUNITY_CHANNEL] }

export function communityChecks(): PreflightCheck<CommunityPreflightInput>[] {
  return [
    {
      id: 'community.disclosure',
      version: 1,
      title: 'Referral disclosure',
      appliesTo,
      run(i) {
        const needs = Boolean(i.link) || PROGRAM_NAME.test(`${i.post.title}\n${i.post.body}`)
        if (!needs) return pass('Value-only draft: no link and no program named.')
        const line = disclosureFor(i.program)
        if (i.post.body.includes(line)) return pass()
        return {
          pass: false,
          measured: 'missing',
          limit: line,
          reason: i.link
            ? `The draft carries a referral link but not the disclosure line for ${i.program}.`
            : `The draft names ${i.program} but has no disclosure line.`,
          blocker: 'channel-or-brand-rule',
        }
      },
      howToPass: 'Any draft with a referral link, or that names a program (micro1, Mercor, SideShift, Launchpoint, Alignerr, Turing, Outlier), carries the exact disclosure line for that program, with no amounts.',
      manualFix: 'Add the disclosure line shown in the limit as its own line at the end of the draft.',
      ladder: [
        step("Append the program's disclosure line (code)", [COMMUNITY_DIRECTIVE.appendDisclosure], 'channel-or-brand-rule'),
        step('Replace any partial disclosure with the exact line (code)', [COMMUNITY_DIRECTIVE.replaceDisclosure], 'channel-or-brand-rule'),
        step('Hold for Rob to add the disclosure', [COMMUNITY_DIRECTIVE.hold('disclosure')], 'channel-or-brand-rule'),
      ],
    },
    {
      id: 'community.referral-copy',
      version: 1,
      title: 'No bonus amounts, income or job promises',
      appliesTo,
      run(i) {
        const hits = referralCopyHits(`${i.post.title}\n${i.post.body}`).filter((h) => !/dash/i.test(h))
        if (!hits.length) return pass()
        return { pass: false, measured: hits.join(' '), limit: 'none', reason: hits.join(' '), blocker: 'channel-or-brand-rule' }
      },
      howToPass: 'No bonus or payout amount, no income claims (earn $, passive income), no job promises ("get hired", job offer, guaranteed), and no posing as the program.',
      manualFix: 'Delete the amount or the promise. Say what the work is and who it suits instead.',
      ladder: [
        step('Drop the sentences that name an amount or a promise (code)', [COMMUNITY_DIRECTIVE.drop('referral-copy')], 'source-material'),
        step('Targeted rewrite of those sentences', [COMMUNITY_DIRECTIVE.rewrite('referral-copy')], 'source-material'),
        step('Hold for Rob to rewrite', [COMMUNITY_DIRECTIVE.hold('referral-copy')], 'source-material'),
      ],
    },
    {
      id: 'community.no-dm-offers',
      version: 1,
      title: 'No "DM me" offers',
      appliesTo,
      run(i) {
        const m = DM_OFFER.exec(`${i.post.title}\n${i.post.body}`)
        return m
          ? { pass: false, measured: m[0], limit: 'none', reason: `The draft offers DMs ("${m[0]}"). Public threads never offer DMs; Rob only answers DMs people send him.`, blocker: 'channel-or-brand-rule' }
          : pass()
      },
      howToPass: 'The draft never invites DMs or private messages ("DM me", "PM me for the link", "DMs open").',
      manualFix: 'Delete the DM line. If a link is allowed, it goes in the draft through the link picker.',
      ladder: [
        step('Drop the sentences that offer DMs (code)', [COMMUNITY_DIRECTIVE.drop('dm')], 'channel-or-brand-rule'),
        step('Targeted rewrite without the DM offer', [COMMUNITY_DIRECTIVE.rewrite('dm')], 'channel-or-brand-rule'),
        step('Hold for Rob to rewrite', [COMMUNITY_DIRECTIVE.hold('dm')], 'channel-or-brand-rule'),
      ],
    },
    {
      id: 'community.saved-links',
      version: 1,
      title: 'Links only from the /go map or saved links',
      appliesTo,
      run(i) {
        const typed = [...`${i.post.title}\n${i.post.body}`.matchAll(URL_IN_TEXT)].map((m) => m[0])
        if (i.linkMissing) {
          return { pass: false, measured: `${i.post.linkKind}:${i.post.linkRef}`, limit: 'a /go slug or an active saved link', reason: 'The picked link is not in the /go map or the active saved links.', blocker: 'missing-asset' }
        }
        if (typed.length) {
          return { pass: false, measured: typed.slice(0, 3).join(', '), limit: 'no typed links', reason: `The draft text has ${typed.length === 1 ? 'a typed link' : `${typed.length} typed links`} (${typed.slice(0, 3).join(', ')}). Links come only from the link picker.`, blocker: 'missing-asset' }
        }
        return pass(i.link ? `Link from ${i.link.kind === 'go' ? 'the /go map' : 'saved links'}.` : 'No link.')
      },
      howToPass: 'The draft text has no typed URL, and its one link (if any) is a /go slug or an active saved per-job link picked from the list.',
      manualFix: 'Delete the typed URL and pick the link from the list. If the program has no saved link, save it on the Pool desk first.',
      ladder: [
        step('Remove the typed links from the text (code)', [COMMUNITY_DIRECTIVE.stripTypedLinks], 'missing-asset'),
        step('Clear a link that is not saved, keeping the draft value-only (code)', [COMMUNITY_DIRECTIVE.clearMissingLink], 'missing-asset'),
        step('Hold for Rob to pick a saved link', [COMMUNITY_DIRECTIVE.hold('saved-link')], 'missing-asset'),
      ],
    },
    {
      id: 'community.link-allowed',
      version: 1,
      title: "The community's rules allow the link",
      appliesTo,
      run(i) {
        if (!i.link) return pass('No link.')
        const r = i.rules.referralLinks
        if (r === 'allowed') return pass()
        if (r === 'megathread_only') {
          return i.post.postType === 'megathread_comment'
            ? pass('Megathread comment.')
            : { pass: false, measured: i.post.postType, limit: 'megathread_comment', reason: 'This community allows referral links only in its megathread.', blocker: 'channel-or-brand-rule' }
        }
        return {
          pass: false,
          measured: r,
          limit: 'allowed',
          reason: r === 'unknown' ? `The rules are not copied, so the conservative default applies: no referral link. ${i.rules.note}` : 'This community bans referral links. Post a value-only draft or skip it.',
          blocker: 'channel-or-brand-rule',
        }
      },
      howToPass: "A link goes only where the community's copied rules allow referral links (or only in its megathread, as a megathread comment). Rules not copied: no link.",
      manualFix: 'Remove the link (value-only draft), make it a megathread comment if the rules allow that, or skip this community.',
      ladder: [
        step('Make it a megathread comment where the rules allow links there (code)', [COMMUNITY_DIRECTIVE.megathread], 'channel-or-brand-rule'),
        step('Remove the link: value-only draft (code)', [COMMUNITY_DIRECTIVE.valueOnly], 'channel-or-brand-rule'),
        step('Skip this community', [COMMUNITY_DIRECTIVE.skipCommunity], 'channel-or-brand-rule'),
      ],
    },
    {
      id: 'community.value-first',
      version: 1,
      title: 'Value first (no self-promotion where it is banned)',
      appliesTo,
      run(i) {
        const rule = i.rules.selfPromo
        if (rule === 'allowed') return pass('Self-promotion allowed.')
        const text = withoutDisclosures(`${i.post.title}\n${i.post.body}`)
        if (rule === 'not_allowed') {
          const cta = CTA.exec(text)
          if (i.link || cta) {
            return { pass: false, measured: i.link ? 'link' : cta![0], limit: 'value only', reason: 'This community bans self-promotion: no link and no sign-up pitch.', blocker: 'channel-or-brand-rule' }
          }
          return pass('Value only.')
        }
        const cta = CTA.exec(text)
        if (cta) return { pass: false, measured: cta[0], limit: 'no pitch', reason: `The draft pitches ("${cta[0]}"). Where self-promotion is limited or not checked, share what you know and let the link speak for itself.`, blocker: 'channel-or-brand-rule' }
        const first = firstSentence(i.post.body)
        if (PROGRAM_NAME.test(first)) return { pass: false, measured: first.slice(0, 80), limit: 'value first', reason: 'The first sentence names a program. Lead with something useful first.', blocker: 'source-material' }
        const min = VALUE_FIRST_MIN_WORDS[i.post.postType]
        const n = words(withoutDisclosures(i.post.body))
        if (n < min) return { pass: false, measured: n, limit: min, reason: `${n} words. A ${i.post.postType === 'post' ? 'post' : 'comment'} here needs at least ${min} words of real help.`, blocker: 'source-material' }
        return pass()
      },
      howToPass: 'Where self-promotion is banned: no link and no sign-up pitch. Where it is limited or not checked: no pitch ("sign up", "use my link", "link in bio"), the first sentence does not name a program, and the draft gives real help (60 words for a post, 25 for a comment).',
      manualFix: 'Open with the useful part (what the work is like, what helped you), drop the pitch, and add more detail if it is short.',
      ladder: [
        step('Drop the pitch sentences (code)', [COMMUNITY_DIRECTIVE.drop('pitch')], 'source-material'),
        step('Targeted rewrite: lead with value', [COMMUNITY_DIRECTIVE.rewrite('value-first')], 'source-material'),
        step('Hold for Rob to add value', [COMMUNITY_DIRECTIVE.hold('value-first')], 'source-material'),
      ],
    },
    {
      id: 'community.weekly-cap',
      version: 1,
      title: 'Weekly cap for this community',
      appliesTo,
      run(i) {
        const cap = i.community.weeklyCap
        if (i.postedThisWeek < cap) return pass(`${i.postedThisWeek} of ${cap} this week.`)
        return { pass: false, measured: i.postedThisWeek, limit: cap, reason: `${i.postedThisWeek} posted in the last 7 days; the cap here is ${cap}.`, blocker: 'channel-or-brand-rule' }
      },
      howToPass: "Fewer posts in this community in the last 7 days than its weekly cap, so it never looks like spam.",
      manualFix: 'Wait until an earlier post is more than 7 days old, or post in another community.',
      ladder: [
        step('Move it to next week', [COMMUNITY_DIRECTIVE.nextWeek], 'channel-or-brand-rule'),
        step('Skip this community this week', [COMMUNITY_DIRECTIVE.skipThisWeek], 'channel-or-brand-rule'),
        step('Hold for Rob', [COMMUNITY_DIRECTIVE.hold('weekly-cap')], 'channel-or-brand-rule'),
      ],
    },
  ]
}

export function communityRegistry() {
  const writing = writingPreflightChecks({ kinds: ['post-text'], channels: [COMMUNITY_CHANNEL] }).filter((c) =>
    (COMMUNITY_WRITING_CHECKS as readonly string[]).includes(c.id),
  ) as unknown as PreflightCheck<CommunityPreflightInput>[]
  return createPreflightRegistry<CommunityPreflightInput>([...writing, ...communityChecks()])
}

export type CommunityCheckResult = { pass: boolean; checks: string[]; failures: PreflightFailure[] }

export async function checkCommunityDraft(input: CommunityPreflightInput): Promise<CommunityCheckResult> {
  return runPreflight(communityRegistry(), input, COMMUNITY_TARGET)
}

// ---------------------------------------------------------------------------------------------
// Code repairs (Fix in code)
// ---------------------------------------------------------------------------------------------

const CODE_TEXT = new Set(['dashes', 'first-person-singular', 'drop-sentences', 'append-disclosure', 'replace-disclosure', 'merge-fallbacks'])
const CODE_LINK = new Set(['strip-typed-links', 'clear-missing-link', 'value-only'])

/** Can the desk apply this directive in code? Writer rewrites and holds are for Rob. */
export function communitySupports(dir: PreflightDirective, input: CommunityPreflightInput): PreflightUnsupported | null {
  const repair = String(dir.set.repair || '')
  if (dir.kind === 'text' && CODE_TEXT.has(repair)) return null
  if (dir.kind === 'link' && CODE_LINK.has(repair)) return null
  if (dir.kind === 'post' && dir.set.placement === 'megathread') {
    return input.rules.referralLinks === 'megathread_only'
      ? null
      : { directive: dir, reason: 'The rules do not allow links in a megathread.', blocker: 'channel-or-brand-rule' }
  }
  if (dir.kind === 'text') return { directive: dir, reason: 'The By hand desk has no writer; Rob rewrites by hand.', blocker: 'missing-generator-option' }
  return { directive: dir, reason: 'Needs Rob: the desk never skips, defers or holds a draft on its own.', blocker: 'channel-or-brand-rule' }
}

function dropTarget(target: string): (s: string) => boolean {
  switch (target) {
    case 'referral-copy':
      return breaksCopyRules
    case 'dm':
      return (s) => DM_OFFER.test(s)
    case 'pitch':
      return (s) => CTA.test(withoutDisclosures(s))
    case 'dashes':
      return (s) => /[–—]/.test(s)
    case 'voice':
      return (s) => findFirstPersonPlural(s).length > 0
    case 'merge-tags':
      return (s) => /\{\{[^}]*\}\}|\{[a-z_]{2,40}\}/i.test(s)
    default:
      return () => false
  }
}

const PARTIAL_DISCLOSURE = /^.*\b(disclosure|referral (partner|link)|may earn)\b.*$/gim

/** Apply code directives to a draft. Returns the new draft fields. */
export function applyCommunityDirectives(
  draft: CommunityInputDraft,
  dirs: readonly PreflightDirective[],
  program: string,
  rules: EffectiveRules,
): CommunityInputDraft {
  let { body, title, linkKind, linkRef, postType } = draft
  for (const dir of dirs) {
    const repair = String(dir.set.repair || '')
    if (dir.kind === 'text') {
      if (repair === 'dashes') {
        body = replaceWritingDashes(body)
        title = replaceWritingDashes(title)
      } else if (repair === 'first-person-singular') {
        body = toFirstPersonSingular(body)
        title = toFirstPersonSingular(title)
      } else if (repair === 'drop-sentences') {
        body = dropSentences(body, dropTarget(String(dir.set.target || '')))
      } else if (repair === 'append-disclosure' && program) {
        const line = disclosureFor(program)
        if (!body.includes(line)) body = `${body.trim()}\n\n${line}`
      } else if (repair === 'replace-disclosure' && program) {
        const line = disclosureFor(program)
        body = `${body.replace(PARTIAL_DISCLOSURE, '').replace(/\n{3,}/g, '\n\n').trim()}\n\n${line}`
      } else if (repair === 'merge-fallbacks') {
        body = body.replace(/\{\{\s*[a-z_.]+\s*\|\s*([^{}]*?)\s*\}\}/gi, '$1').replace(/\{\{[^{}]{1,60}\}\}|\{[a-z_]{2,40}\}/gi, '')
      }
    } else if (dir.kind === 'link') {
      if (repair === 'strip-typed-links') {
        body = body.replace(URL_IN_TEXT, '').replace(/[ \t]{2,}/g, ' ').replace(/ ([,.!?])/g, '$1').trim()
        title = title.replace(URL_IN_TEXT, '').trim()
      } else if (repair === 'clear-missing-link' || repair === 'value-only') {
        linkKind = ''
        linkRef = ''
      }
    } else if (dir.kind === 'post' && dir.set.placement === 'megathread' && rules.referralLinks === 'megathread_only') {
      postType = 'megathread_comment'
    }
  }
  return { ...draft, body, title, linkKind, linkRef, postType }
}

/**
 * Fix in code: the PLAT-618 retry engine (3 different steps at most), code repairs only. Returns
 * the repaired draft and the record (passed, or needs_review with how to pass).
 */
export async function fixCommunityDraft(opts: {
  community: Community
  draft: CommunityInputDraft
  ctx: CommunityLinkContext
  drafts?: readonly Pick<CommunityDraft, 'communityId' | 'status' | 'postedAt'>[]
  now?: Date
}): Promise<{ draft: CommunityInputDraft; record: PreflightRecord }> {
  const now = opts.now ?? new Date()
  let current = opts.draft
  const build = (d: CommunityInputDraft) => buildCommunityInput({ ...opts, draft: d, now })
  const out = await runPreflightWithRetries<CommunityPreflightInput>({
    registry: communityRegistry(),
    input: build(current),
    target: COMMUNITY_TARGET,
    now: () => now,
    supports: communitySupports,
    regenerate: async (directives, _failures, ctx) => {
      const supported = directives.filter((x) => !communitySupports(x, ctx.input))
      const unsupported = directives.map((x) => communitySupports(x, ctx.input)).filter((x): x is PreflightUnsupported => Boolean(x))
      current = applyCommunityDirectives(current, supported, ctx.input.program, ctx.input.rules)
      return { input: build(current), unsupported }
    },
  })
  return { draft: current, record: out.record }
}
