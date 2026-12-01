/**
 * PLAT-539: the By hand desk. Rules checks (writing.* and community.*), saved links only, Mark
 * posted on the community's domain, and the desk actions against a fake query function. No
 * network, no database, nothing posts.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import { ROB_REFERRALS_DISCLOSURE, ROB_REFERRALS_PROGRAM_DISCLOSURE, ROB_REFERRALS_UGC_DISCLOSURE, type RobJobLink } from '@hskrg/rcg'
import { assertPreflightCheck } from '@hskrg/social'
import { saveDraft, addCommunity } from '@/lib/staff/data/community-actions'
import type { Query } from '@/lib/staff/data/query'
import { communityUrlProblem, effectiveRules, postedUrlProblem, type Community, type CommunityDraft } from './catalog'
import { communityLinkOptions, resolveDraftLink, type CommunityLinkContext } from './links'
import { buildCommunityInput, checkCommunityDraft, communityRegistry, fixCommunityDraft } from './preflight'
import { cleanDraftEdit, cleanNewCommunity } from './validate'

const NOW = new Date('2026-12-01T15:00:00Z')

const community = (over: Partial<Community> = {}): Community => ({
  id: 'rcm_1',
  kind: 'reddit',
  name: 'r/WorkOnline',
  url: 'https://www.reddit.com/r/WorkOnline/',
  rulesText: 'Referral links only in the weekly thread.',
  rulesSourceUrl: 'https://www.reddit.com/r/WorkOnline/about/rules/',
  rulesCheckedOn: '2026-11-30',
  referralLinks: 'allowed',
  selfPromo: 'allowed',
  weeklyCap: 1,
  accountNote: '',
  status: 'active',
  createdAt: '',
  updatedAt: '',
  ...over,
})

const VALUE =
  'I have spent the last few months doing AI training and evaluation work on the side. The projects I see most often want people with real domain depth, a careful eye for detail, and patience with long written rubrics. ' +
  'It is flexible, but it is not steady, so I treat it as extra rather than a plan. If you have a specialty like law, medicine, or software, it is worth a look.'

const draft = (over: Partial<CommunityDraft> = {}): CommunityDraft => ({
  id: 'rcd_1',
  communityId: 'rcm_1',
  postType: 'post',
  title: 'What AI training work is actually like',
  body: `${VALUE}\n\n${ROB_REFERRALS_DISCLOSURE}`,
  linkKind: 'go',
  linkRef: 'micro1',
  status: 'draft',
  postedUrl: '',
  postedAt: null,
  approvedAt: null,
  approvedBy: '',
  createdAt: '',
  updatedAt: '',
  ...over,
})

const jobLink = (over: Partial<RobJobLink> = {}): RobJobLink => ({
  id: 'rjl_1',
  program: 'alignerr',
  jobTitle: 'Physics expert',
  url: 'https://app.alignerr.com/signin?referral-code=X&program=1&referralJobId=2',
  note: '',
  active: true,
  createdBy: 'rob',
  createdAt: '',
  ...over,
})

const ctx: CommunityLinkContext = { jobLinks: [jobLink()] }

async function check(d: CommunityDraft, c: Community = community(), drafts: CommunityDraft[] = []) {
  return checkCommunityDraft(buildCommunityInput({ community: c, draft: d, ctx, drafts, now: NOW }))
}
const failed = (r: { failures: { checkId: string }[] }) => r.failures.map((f) => f.checkId).sort()

// ---------------------------------------------------------------------------------------------
// Registry
// ---------------------------------------------------------------------------------------------

test('PLAT-539: the registry runs the writing checks and every community check has an id, version, howToPass and 3 different ladder steps', () => {
  const ids = communityRegistry()
    .all()
    .map((c) => c.id)
  for (const id of ['writing.dashes', 'writing.first-person-singular', 'writing.merge-tags']) assert.ok(ids.includes(id), id)
  for (const c of communityRegistry().all()) assertPreflightCheck(c as never)
  assert.ok(ids.filter((id) => id.startsWith('community.')).length >= 7)
  assert.ok(!ids.includes('writing.unsubscribe'), 'email-only checks stay off the By hand desk')
})

test('PLAT-539: a clean draft with a /go link and the disclosure passes', async () => {
  const r = await check(draft())
  assert.deepEqual(r.failures, [])
  assert.equal(r.pass, true)
})

// ---------------------------------------------------------------------------------------------
// Copy rules
// ---------------------------------------------------------------------------------------------

test('PLAT-539: a draft with a link and no disclosure fails community.disclosure', async () => {
  const r = await check(draft({ body: VALUE }))
  assert.deepEqual(failed(r), ['community.disclosure'])
  assert.match(r.failures[0].reason, /disclosure/)
})

test('PLAT-539: naming a program with no link still needs the disclosure; a value-only draft does not', async () => {
  assert.deepEqual(failed(await check(draft({ linkKind: '', linkRef: '', body: `${VALUE} I have done some micro1 projects.` }))), ['community.disclosure'])
  assert.deepEqual(failed(await check(draft({ linkKind: '', linkRef: '', body: VALUE }))), [])
})

test('PLAT-539: the disclosure must match the program (UGC line for SideShift, program line for a saved Alignerr link)', async () => {
  assert.deepEqual(failed(await check(draft({ linkRef: 'sideshift' }))), ['community.disclosure'], 'micro1 partner line is not true for SideShift')
  assert.deepEqual(failed(await check(draft({ linkRef: 'sideshift', body: `${VALUE}\n\n${ROB_REFERRALS_UGC_DISCLOSURE}` }))), [])
  assert.deepEqual(failed(await check(draft({ linkKind: 'job_link', linkRef: 'rjl_1', body: `${VALUE}\n\n${ROB_REFERRALS_PROGRAM_DISCLOSURE}` }))), [])
})

test('PLAT-539: bonus amounts, income claims and job promises fail community.referral-copy', async () => {
  for (const bad of ['The referral bonus is $50 for each person.', 'You can earn $40 an hour easily.', 'Sign up and get hired this week.', 'This is guaranteed work.']) {
    const r = await check(draft({ body: `${VALUE} ${bad}\n\n${ROB_REFERRALS_DISCLOSURE}` }))
    assert.ok(failed(r).includes('community.referral-copy'), bad)
  }
})

test('PLAT-539: we, our and us fail the RCG voice check (writing.first-person-singular)', async () => {
  for (const bad of ['We think it is worth a look.', 'Our team found it useful.', 'Tell us what you think.']) {
    const r = await check(draft({ body: `${VALUE} ${bad}\n\n${ROB_REFERRALS_DISCLOSURE}` }))
    assert.deepEqual(failed(r), ['writing.first-person-singular'], bad)
  }
})

test('PLAT-539: em dashes fail writing.dashes; DM offers fail community.no-dm-offers', async () => {
  assert.deepEqual(failed(await check(draft({ body: `${VALUE} It is flexible — mostly.\n\n${ROB_REFERRALS_DISCLOSURE}` }))), ['writing.dashes'])
  assert.deepEqual(failed(await check(draft({ body: `${VALUE} DM me for the link.\n\n${ROB_REFERRALS_DISCLOSURE}` }))), ['community.no-dm-offers'])
})

// ---------------------------------------------------------------------------------------------
// Links: the /go map and saved links only
// ---------------------------------------------------------------------------------------------

test('PLAT-539: links resolve only from the /go map or active saved job links', () => {
  assert.equal(resolveDraftLink({ linkKind: 'go', linkRef: 'micro1' }, ctx)?.href, 'https://robertcgregory.com/go/micro1')
  assert.equal(resolveDraftLink({ linkKind: 'go', linkRef: 'mercor' }, ctx), null, 'not in the /go map')
  assert.equal(resolveDraftLink({ linkKind: 'go', linkRef: 'https://refer.micro1.ai/x' }, ctx), null)
  assert.equal(resolveDraftLink({ linkKind: 'job_link', linkRef: 'rjl_1' }, ctx)?.href, jobLink().url)
  assert.equal(resolveDraftLink({ linkKind: 'job_link', linkRef: 'rjl_1' }, { jobLinks: [jobLink({ active: false })] }), null, 'inactive')
  assert.equal(resolveDraftLink({ linkKind: 'job_link', linkRef: 'rjl_1' }, { jobLinks: [jobLink({ url: 'https://evil.example/alignerr' })] }), null, 'off host')
  assert.equal(resolveDraftLink({ linkKind: 'job_link', linkRef: 'rjl_9' }, ctx), null, 'unknown id')
  const opts = communityLinkOptions(ctx)
  assert.ok(opts.every((o) => (o.linkKind === 'go' ? ['micro1', 'sideshift', 'launchpoint'].includes(o.linkRef) : o.linkRef === 'rjl_1')))
  assert.deepEqual(cleanDraftEdit({ linkKind: 'url', linkRef: 'https://x' }).ok, false, 'a typed URL is never a link kind')
})

test('PLAT-539: a typed URL in the text or a link that is not saved fails community.saved-links', async () => {
  assert.deepEqual(failed(await check(draft({ body: `${VALUE} https://refer.micro1.ai/abc\n\n${ROB_REFERRALS_DISCLOSURE}` }))), ['community.saved-links'])
  assert.deepEqual(failed(await check(draft({ body: `${VALUE} www.mercor.com/ref\n\n${ROB_REFERRALS_DISCLOSURE}` }))), ['community.saved-links'])
  const r = await check(draft({ linkRef: 'mercor' }))
  assert.ok(failed(r).includes('community.saved-links'))
})

// ---------------------------------------------------------------------------------------------
// Community rules and the conservative default
// ---------------------------------------------------------------------------------------------

test('PLAT-539: rules not copied (or older than 90 days) mean the conservative default: no link, value first', async () => {
  const unchecked = community({ rulesText: '', rulesSourceUrl: '', rulesCheckedOn: '' })
  assert.equal(effectiveRules(unchecked, NOW).copied, false)
  assert.equal(effectiveRules(community({ rulesCheckedOn: '2026-08-01' }), NOW).referralLinks, 'unknown')
  assert.equal(effectiveRules(community({ rulesSourceUrl: 'https://example.com/rules' }), NOW).copied, false, 'rules page must be on the community domain')
  assert.deepEqual(failed(await check(draft(), unchecked)), ['community.link-allowed'])
  assert.deepEqual(failed(await check(draft({ linkKind: '', linkRef: '' }), unchecked)), [], 'value-only passes the default')
  const short = await check(draft({ linkKind: '', linkRef: '', body: `micro1 is great.\n\n${ROB_REFERRALS_DISCLOSURE}` }), unchecked)
  assert.deepEqual(failed(short), ['community.value-first'])
})

test('PLAT-539: a community that bans links or self-promotion gets value-only drafts; megathread-only needs a megathread comment', async () => {
  assert.deepEqual(failed(await check(draft(), community({ referralLinks: 'not_allowed' }))), ['community.link-allowed'])
  assert.deepEqual(failed(await check(draft(), community({ referralLinks: 'megathread_only' }))), ['community.link-allowed'])
  assert.deepEqual(failed(await check(draft({ postType: 'megathread_comment' }), community({ referralLinks: 'megathread_only' }))), [])
  const noPromo = community({ selfPromo: 'not_allowed' })
  assert.deepEqual(failed(await check(draft(), noPromo)), ['community.value-first'])
  assert.deepEqual(failed(await check(draft({ linkKind: '', linkRef: '', body: `${VALUE} Use my link to sign up.\n\n${ROB_REFERRALS_DISCLOSURE}` }), noPromo)), ['community.value-first'])
})

test('PLAT-539: the weekly cap blocks a second post in 7 days', async () => {
  const posted = draft({ id: 'rcd_0', status: 'posted', postedAt: '2026-11-29T12:00:00Z' })
  assert.deepEqual(failed(await check(draft(), community(), [posted])), ['community.weekly-cap'])
  assert.deepEqual(failed(await check(draft(), community(), [{ ...posted, postedAt: '2026-11-20T12:00:00Z' }])), [])
})

// ---------------------------------------------------------------------------------------------
// Fix in code: the PLAT-618 ladder, code-only
// ---------------------------------------------------------------------------------------------

test('PLAT-539: Fix in code repairs dashes, voice, the disclosure and DM offers, and passes', async () => {
  const bad = draft({ body: `${VALUE} We like it — a lot. DM me for the link.` })
  const out = await fixCommunityDraft({ community: community(), draft: bad, ctx, now: NOW })
  assert.equal(out.record.status, 'passed', JSON.stringify(out.record.howToPass))
  assert.ok(out.draft.body.includes(ROB_REFERRALS_DISCLOSURE))
  assert.doesNotMatch(out.draft.body, /—|\bWe\b|DM me/)
  assert.ok(out.record.attempts.length <= 4)
})

test('PLAT-539: Fix in code makes a draft value-only where links are not allowed, and says what Rob must do when code cannot pass it', async () => {
  const out = await fixCommunityDraft({ community: community({ referralLinks: 'not_allowed' }), draft: draft(), ctx, now: NOW })
  assert.equal(out.record.status, 'passed')
  assert.equal(out.draft.linkKind, '')
  const capped = await fixCommunityDraft({
    community: community(),
    draft: draft(),
    ctx,
    drafts: [draft({ id: 'rcd_0', status: 'posted', postedAt: '2026-11-30T12:00:00Z' })],
    now: NOW,
  })
  assert.equal(capped.record.status, 'needs_review')
  assert.ok(capped.record.howToPass.some((h) => /weekly cap/i.test(h)))
})

// ---------------------------------------------------------------------------------------------
// Communities and Mark posted
// ---------------------------------------------------------------------------------------------

test('PLAT-539: community links must be on the platform domain; Discord is refused', () => {
  assert.equal(communityUrlProblem('reddit', 'https://www.reddit.com/r/WorkOnline/'), null)
  assert.match(String(communityUrlProblem('reddit', 'https://www.reddit.com/user/x')), /subreddit/)
  assert.match(String(communityUrlProblem('forum', 'https://discord.gg/abc')), /Discord/)
  assert.match(String(communityUrlProblem('facebook_group', 'https://example.com/groups/1')), /facebook\.com/)
  assert.match(String(communityUrlProblem('forum', 'http://forum.example.com/')), /https/)
  assert.equal(cleanNewCommunity({ kind: 'discord', name: 'x', url: 'https://discord.gg/x' }).ok, false)
})

test('PLAT-539: Mark posted needs an https URL on the community domain (and in the same subreddit)', () => {
  const c = community()
  assert.equal(postedUrlProblem(c, 'https://www.reddit.com/r/WorkOnline/comments/abc/what_ai_training/'), null)
  assert.equal(postedUrlProblem(c, 'https://old.reddit.com/r/workonline/comments/abc/x/'), null)
  assert.match(String(postedUrlProblem(c, 'http://www.reddit.com/r/WorkOnline/comments/abc/')), /https/)
  assert.match(String(postedUrlProblem(c, 'https://www.reddit.com/r/beermoney/comments/abc/')), /r\/WorkOnline/)
  assert.match(String(postedUrlProblem(c, 'https://evilreddit.com/r/WorkOnline/comments/abc/')), /reddit\.com/)
  assert.match(String(postedUrlProblem(c, 'not a url')), /https/)
  const forum = community({ kind: 'forum', url: 'https://www.forum.example.org/c/side-work' })
  assert.equal(postedUrlProblem(forum, 'https://forum.example.org/t/123'), null)
  assert.match(String(postedUrlProblem(forum, 'https://example.org/t/123')), /forum\.example\.org/)
})

// ---------------------------------------------------------------------------------------------
// Desk actions against a fake database
// ---------------------------------------------------------------------------------------------

function fakeDb(c: Community, drafts: CommunityDraft[]) {
  const sql: string[] = []
  const row = (d: CommunityDraft) => ({
    id: d.id,
    community_id: d.communityId,
    post_type: d.postType,
    title: d.title,
    body: d.body,
    link_kind: d.linkKind,
    link_ref: d.linkRef,
    status: d.status,
    posted_url: d.postedUrl,
    posted_at: d.postedAt,
    approved_at: d.approvedAt,
    approved_by: d.approvedBy,
  })
  const cRow = {
    id: c.id,
    kind: c.kind,
    name: c.name,
    url: c.url,
    rules_text: c.rulesText,
    rules_source_url: c.rulesSourceUrl,
    rules_checked_on: c.rulesCheckedOn,
    referral_links: c.referralLinks,
    self_promo: c.selfPromo,
    weekly_cap: c.weeklyCap,
    account_note: c.accountNote,
    status: c.status,
  }
  const q: Query = async (text, params = []) => {
    sql.push(text)
    if (/from staff_referral_job_links/.test(text)) return { rows: [] }
    if (/insert into rcg\.desk_events/.test(text)) return { rows: [] }
    if (/from staff_referral_communities/.test(text)) return { rows: [cRow] }
    if (/from staff_referral_community_drafts [^]*status = 'posted'/.test(text)) return { rows: drafts.filter((d) => d.status === 'posted').map(row) }
    if (/from staff_referral_community_drafts/.test(text)) return { rows: drafts.filter((d) => d.id === params[1]).map(row) }
    if (/^update staff_referral_community_drafts/.test(text)) {
      const d = drafts.find((x) => x.id === params[1])!
      const cols = [...text.matchAll(/(\w+) = \$(\d+)/g)].map((m) => [m[1], params[Number(m[2]) - 1]] as const)
      for (const [col, v] of cols) {
        if (col === 'status') d.status = v as CommunityDraft['status']
        if (col === 'posted_url') d.postedUrl = String(v)
        if (col === 'posted_at') d.postedAt = (v as Date).toISOString()
        if (col === 'body') d.body = String(v)
      }
      return { rows: [row(d)] }
    }
    if (/^insert into staff_referral_communities/.test(text)) return { rows: [{ ...cRow, id: params[0], kind: params[2] }] }
    throw new Error(`unexpected SQL: ${text}`)
  }
  return { q, sql }
}

test('PLAT-539: Approve is refused while the rules check fails, and allowed once it passes', async () => {
  const d = draft({ body: VALUE })
  const db = fakeDb(community(), [d])
  const no = await saveDraft(db.q, 'rob@example.com', { id: d.id, action: 'approve' }, NOW)
  assert.equal(no.ok, false)
  assert.ok(!no.ok && no.problems?.some((p) => /disclosure/i.test(p)))
  assert.equal(d.status, 'draft')
  const yes = await saveDraft(db.q, 'rob@example.com', { id: d.id, action: 'approve', fields: { body: `${VALUE}\n\n${ROB_REFERRALS_DISCLOSURE}` } }, NOW)
  assert.equal(yes.ok, true, JSON.stringify(yes))
  assert.equal(d.status, 'approved')
})

test('PLAT-539: Mark posted needs an approved draft and a live link on the community domain', async () => {
  const d = draft()
  const db = fakeDb(community(), [d])
  const early = await saveDraft(db.q, 'rob', { id: d.id, action: 'mark_posted', postedUrl: 'https://www.reddit.com/r/WorkOnline/comments/a/b/' }, NOW)
  assert.equal(early.ok, false, 'not approved yet')
  d.status = 'approved'
  const wrong = await saveDraft(db.q, 'rob', { id: d.id, action: 'mark_posted', postedUrl: 'https://www.facebook.com/groups/1/posts/2' }, NOW)
  assert.equal(wrong.ok, false)
  assert.equal(d.status, 'approved')
  const ok = await saveDraft(db.q, 'rob', { id: d.id, action: 'mark_posted', postedUrl: 'https://www.reddit.com/r/WorkOnline/comments/a/b/' }, NOW)
  assert.equal(ok.ok, true)
  assert.equal(d.status, 'posted')
  assert.equal(d.postedUrl, 'https://www.reddit.com/r/WorkOnline/comments/a/b/')
  assert.ok(!db.sql.some((s) => /reddit|fetch/i.test(s) && !/staff_referral|desk_events/.test(s)), 'no outside call')
})

test('PLAT-539: adding a Discord community is refused before any write', async () => {
  const db = fakeDb(community(), [])
  const out = await addCommunity(db.q, 'rob', { type: 'community', kind: 'forum', name: 'X', url: 'https://discord.com/invite/abc' })
  assert.equal(out.ok, false)
  assert.equal(db.sql.length, 0)
})
