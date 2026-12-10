/**
 * PLAT-1097: RCG's SEO auto-approve, direct-lane apply and live verify (parity with Business Rocket PLAT-1073 / 1095),
 * plus the approve step of the PR lane (lib/staff/seo/pr-lane.ts). Rob 12/9: complete automation, no human step; the
 * safety rules are checks, not people.
 *
 * 1. Sync. The engine's tickets (rcg.seo_workspace.engine.fixTickets) become rows in rcg.seo_changes. A /blog/<slug>
 *    post (public.staff_referral_blog_posts) is the DIRECT lane; an app page in the PR edit map is the PR lane.
 * 2. Approve. The change is planned on the LIVE page: the field's rendered value is the before value, the ticket's
 *    proposedValue the after value (no value: the shared proposer @hskrg/seo/final-qa proposeSeoValue drafts one from
 *    the page and its own top Search Console query, held to the preflight limits; a refused draft files ONE card).
 *    A link swap (links_to_redirect) rewrites the redirecting href in the post body to its final URL. Then the shared
 *    SEO preflight (stage approve) and the Gemini final QA run on that exact version hash. Both green: 'approved' by
 *    system:auto at that hash. A red preflight: 'preflight_failed' + one card. A QA fail: 'failed' + one card. A QA
 *    that could not run: the row stays, one card, and no further model call this run (stop on the first vendor error).
 * 3. Apply (direct lane). SEO_PRODUCTION_ENABLED (the route) and SEO_SITE_WRITES_PAUSED (here) gate it. Weekdays 9:00
 *    to 16:00 New York, at most 5 writes per day and 1 per post per 7 days. The guarded claim at the exact hash, a
 *    stale check against the live page, then ONE write to the post: its meta.seo override (title, description,
 *    canonical, H1, rendered exactly as written by app/blog/[slug]/page.tsx) or its body (a link swap). The post's
 *    overrides and body before the write are the undo snapshot.
 * 4. Verify (also while paused: reads, and an undo is allowed). The live page (cache-busted, no redirect follow) must
 *    show the new value at +10 minutes, +1 hour or +6 hours after the write; still not at +6h: auto-undo from the
 *    snapshot (only while the stored value is still exactly what the lane wrote) and one card.
 */
import { seoSiteWriteGate } from '@hskrg/seo'
import { seoLiveHead, seoUrlKey } from '@hskrg/seo/pr-lane'
import {
  countH1,
  preflightSeoChange,
  seoChangeUrlsToFetch,
  seoChangeVersionHash,
  seoKitFactsFromGeneration,
  seoLiveValueHash,
  kitApprovedFacts,
  type SeoChange,
  type SeoKitFacts,
  type SeoPreflightFacts,
} from '@hskrg/seo/preflight'
import {
  SEO_QA_VIEWPORTS,
  captureSeoScreenshots,
  missingSeoViewports,
  proposeSeoValue,
  runSeoFinalQa,
  seoAfterTarget,
  seoFinalQaDetail,
  seoProposalCard,
  seoSerpSnippet,
  type SeoFinalQaDeps,
  type SeoScreenshotter,
} from '@hskrg/seo/final-qa'
import { BLOG_TABLE, RCG_POST_SEO_FIELDS } from '../data/blog'
import { activeBrandKit } from '../data/brand-kits'
import type { Query } from '../data/query'
import {
  appliedToObjectSince,
  autoOf,
  countAppliesSince,
  getChange,
  isLinkSwap,
  listChanges,
  patchAuto,
  seoChangeKindFor,
  seoFieldForTicket,
  sha256,
  syncProposals,
  transition,
  type SeoChangeRow,
  type SeoField,
  type SeoTicket,
} from './changes'
import { SEO_BRAND_LABEL, SEO_ORIGIN, SEO_WORKSPACE } from './site'
import { getSeoRow } from './store'

export const SEO_AUTO_ACTOR = 'system:auto'
/** The locale for the change-window clock parts (24-hour English; the timezone is New York). */
const SITE_LOCALE = 'en-GB'

export const SEO_APPLY_LIMITS = {
  perSitePerDay: 5,
  perPostDays: 7,
  windowStartHour: 9,
  windowEndHour: 16,
  timezone: 'America/New_York',
  /** Verify re-checks after the write, in minutes. Failing the last one auto-undoes. */
  verifyMinutes: [10, 60, 360] as readonly number[],
  approvalsPerRun: 3,
  appliesPerRun: 3,
} as const

/** One URL without following redirects (status, Location, body). Null when the fetch failed. */
export type RawFetch = (url: string) => Promise<{ status: number; location: string | null; html: string } | null>

export type SeoChangeCard = { id: string; title: string; severity: 'error' | 'warning'; href: string; body?: string }

export type SeoApplyDeps = {
  env: Record<string, string | undefined>
  now(): Date
  /** The live site, no redirect follow, cache-busted. */
  fetchRaw: RawFetch
  screenshotter: SeoScreenshotter | null
  /** Gemini (default GEMINI_API_KEY and global fetch). */
  qa: SeoFinalQaDeps
  /** RCG's board path (lib/staff/seo/production.ts seoStopCardDeps pattern), one line per card id (the marker). */
  fileCard(card: SeoChangeCard): Promise<unknown>
}

const BUST = '_seo'

/** The production live fetch: no redirect follow, a cache-bust query (stripped from a Location). */
export const liveFetchRaw = (fetchImpl: typeof fetch = fetch, now: () => Date = () => new Date()): RawFetch => async (url) => {
  try {
    const u = new URL(url)
    u.searchParams.set(BUST, String(now().getTime()))
    const res = await fetchImpl(u.toString(), { redirect: 'manual', cache: 'no-store', signal: AbortSignal.timeout(15_000), headers: { 'user-agent': 'RcgSeoApply/1.0', 'cache-control': 'no-cache' } })
    let location = res.headers.get('location')
    if (location) {
      try {
        const l = new URL(location, u)
        l.searchParams.delete(BUST)
        location = l.toString()
      } catch {
        /* as sent */
      }
    }
    return { status: res.status, location, html: res.status === 200 ? await res.text() : '' }
  } catch {
    return null
  }
}

// ----------------------------------------------------------------------------------------------------- context

export type SeoContext = {
  titles: Array<{ url: string; title: string }> | null
  gsc: Array<{ query: string; page: string; clicks: number; impressions: number; position: number }> | null
  kit: SeoKitFacts | null
}

export async function seoContext(q: Query): Promise<SeoContext> {
  const row = await getSeoRow(q).catch(() => null)
  const pages = (row?.auditReport?.sitemapOrCrawled || []) as Array<{ url?: string; title?: string | null; onPage?: { title?: string } }>
  const titles = pages.map((p) => ({ url: String(p.url || ''), title: String(p.title || p.onPage?.title || '').trim() })).filter((p) => p.url && p.title)
  const gsc = (row?.snapshot?.queryPages || null) as SeoContext['gsc']
  let kit: SeoKitFacts | null = null
  try {
    const k = await activeBrandKit(q)
    const gen = (k?.outputJson as { generation?: Parameters<typeof seoKitFactsFromGeneration>[0] } | null)?.generation
    kit = gen ? seoKitFactsFromGeneration(gen) : null
  } catch {
    kit = null
  }
  return { titles: titles.length ? titles : null, gsc: gsc && gsc.length ? gsc : null, kit }
}

const samePage = (a: string, b: string) => seoUrlKey(a) === seoUrlKey(b)
function pageQueries(ctx: SeoContext, url: string) {
  return (ctx.gsc || [])
    .filter((r) => samePage(r.page, url))
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 25)
    .map((r) => ({ query: r.query, clicks: r.clicks, impressions: r.impressions, position: r.position }))
}

// ------------------------------------------------------------------------------------------------- page fields

const H1_RE = /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi
const plain = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim()

/** The value the live page renders for a field (null: the page does not have it). */
export function renderedField(html: string, field: SeoField, url: string): string | null {
  const head = seoLiveHead(html)
  if (field === 'title') return head.title
  if (field === 'meta_description') return head.description
  if (field === 'canonical') return head.canonical ? seoUrlKey(head.canonical, url) : null
  const h1s = [...html.matchAll(H1_RE)].map((m) => plain(m[1]))
  return h1s.length === 1 ? h1s[0] : null
}

const escAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** The live page with one field set (the AFTER render for the Gemini final QA), scripts removed. */
export function previewField(html: string, field: SeoField | 'content', after: string, change?: { href?: string; finalUrl?: string }): string | null {
  const v = escAttr(after)
  let out: string | null = null
  if (field === 'title') out = /<title\b[^>]*>[\s\S]*?<\/title>/i.test(html) ? html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, `<title>${v}</title>`) : null
  else if (field === 'meta_description') out = html.replace(/(<meta\b[^>]*\bname\s*=\s*["']description["'][^>]*\bcontent\s*=\s*)("[^"]*"|'[^']*')/i, `$1"${v}"`)
  else if (field === 'canonical') out = html.replace(/(<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*\bhref\s*=\s*)("[^"]*"|'[^']*')/i, `$1"${v}"`)
  else if (field === 'h1') out = (html.match(H1_RE) || []).length === 1 ? html.replace(/(<h1\b[^>]*>)[\s\S]*?(<\/h1>)/i, `$1${v}$2`) : null
  else if (change?.href && change.finalUrl) out = html.split(`href="${change.href}"`).join(`href="${escAttr(change.finalUrl)}"`)
  return out === null ? null : out.replace(/<script\b[\s\S]*?<\/script>/gi, '')
}

/** The post a /blog/<slug> URL renders (any state but removed). */
async function postBySlug(q: Query, url: string): Promise<{ id: string; slug: string; title: string; excerpt: string; body: string; meta: Record<string, any> } | null> {
  const slug = (() => {
    try {
      return new URL(url).pathname.replace(/\/+$/, '').split('/').pop() || ''
    } catch {
      return ''
    }
  })()
  if (!/^[a-z0-9-]{1,100}$/.test(slug)) return null
  const r = await q(`select id, slug, title, excerpt, body_markdown, meta from ${BLOG_TABLE} where slug = $1 and removed_at is null limit 1`, [slug])
  const x = r.rows[0]
  if (!x) return null
  const meta = x.meta && typeof x.meta === 'object' ? (x.meta as Record<string, any>) : {}
  return { id: String(x.id), slug: String(x.slug), title: String(x.title), excerpt: String(x.excerpt || ''), body: String(x.body_markdown || ''), meta }
}

/** Replace a redirecting href in Markdown links ([text](href)) with its final URL. Null when it is not there. */
export function swapMarkdownLink(body: string, href: string, finalUrl: string): string | null {
  const esc = href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const re = new RegExp(`(\\]\\(\\s*<?)${esc}(>?(?:\\s+"[^"]*")?\\s*\\))`, 'g')
  if (!re.test(body)) return null
  return body.replace(re, `$1${finalUrl}$2`)
}

// ---------------------------------------------------------------------------------------------------- approve

export type ApproveOutcome = { id: string; ticket: string; outcome: string; vendorStop?: boolean }

const PAGE_TITLE_SUFFIX = ' · Rob Gregory'

function entry(now: Date, action: string, outcome: string) {
  return { at: now.toISOString(), by: SEO_AUTO_ACTOR, action, outcome: outcome.slice(0, 600) }
}

async function card(deps: SeoApplyDeps, row: SeoChangeRow, marker: string, title: string, body: string): Promise<string | null> {
  try {
    await deps.fileCard({ id: marker, title: title.slice(0, 200), severity: 'error', href: `${SEO_ORIGIN}/staff/seo`, body: `${body}\n\nrcg.seo_changes row ${row.id} (ticket ${row.ticket_id}, ${row.kind} on ${row.url}). Filed by ${SEO_AUTO_ACTOR}.` })
    return marker
  } catch (e) {
    console.error('[seo-apply] card failed', marker, e instanceof Error ? e.message.slice(0, 200) : 'failed')
    return null
  }
}

/** Does a row still need an approval on its exact version? */
export function needsApproval(row: SeoChangeRow): boolean {
  if (row.state === 'proposed' || row.state === 'stale') return true
  return false
}

/**
 * Plan on the live page, preflight with BR's ladder rules, screenshots and the Gemini final QA; approve as system:auto
 * only when both pass on the same version hash. `prPaths` decides whether the row is a PR-lane page.
 */
export async function autoApproveChange(q: Query, row: SeoChangeRow, deps: SeoApplyDeps, ctx: SeoContext): Promise<ApproveOutcome> {
  const now = deps.now()
  const out = (outcome: string, extra: Partial<ApproveOutcome> = {}): ApproveOutcome => ({ id: row.id, ticket: row.ticket_id, outcome, ...extra })
  const auto = autoOf(row)
  const mark = async (key: string, outcome: string) => {
    await patchAuto(q, row.id, row.version_hash, { evaluated: key, outcome: outcome.slice(0, 300) })
  }
  const t = row.ticket as SeoTicket
  const field = seoFieldForTicket(t)
  const swap = !field && isLinkSwap(t)
  if (!field && !swap) {
    if (auto.evaluated === `unsupported:${row.version_hash}`) return out('skipped: not a change this desk writes')
    await mark(`unsupported:${row.version_hash}`, `not planned: ${t.issueId} is not a page field or a link swap`)
    return out('not planned: not supported')
  }
  if (row.lane === 'pr' && (swap || field === 'h1' || field === 'canonical')) {
    if (auto.evaluated === `pr-unsupported:${row.version_hash}`) return out('skipped: not on the PR lane')
    const key = await card(deps, row, `rcg-seo-pr-unsupported:${row.ticket_id}`, `RCG SEO: the PR lane does not write ${swap ? 'link swaps' : field} on ${t.url}`, `The PR lane writes a title or description on an app page (the edit map, lib/site/pages.ts HUB_PAGES). This ${swap ? 'link swap' : field} change is held. No manual step: extend the PR lane writer.`)
    await mark(`pr-unsupported:${row.version_hash}`, 'not supported on the PR lane')
    return out('not supported on the PR lane', key ? {} : {})
  }
  const live = await deps.fetchRaw(t.url)
  if (!live || live.status !== 200 || !live.html) return out(`skipped: the live page answered ${live?.status ?? 'nothing'}; it re-plans next run`)
  const post = row.lane === 'direct' ? await postBySlug(q, t.url) : null
  if (row.lane === 'direct' && !post) {
    if (auto.evaluated === `nopost:${row.version_hash}`) return out('skipped: no post')
    await mark(`nopost:${row.version_hash}`, `${t.url} is not an RCG blog post in ${BLOG_TABLE}`)
    return out('not planned: no post')
  }
  let path = '/'
  try {
    path = new URL(t.url).pathname.replace(/\/+$/, '') || '/'
  } catch {
    return out('not planned: bad URL')
  }

  let change: SeoChange
  if (swap) {
    // The final URL in the same form as the old link (a site path stays a path).
    const fin = new URL(String(t.finalUrl), t.url)
    const target = String(t.href).startsWith('/') && fin.origin === new URL(t.url).origin ? `${fin.pathname}${fin.search}` : fin.toString()
    const after = swapMarkdownLink(post!.body, String(t.href), target)
    if (after === null) {
      if (auto.evaluated === `nolink:${row.version_hash}`) return out('skipped: the link is gone')
      await mark(`nolink:${row.version_hash}`, `the post body has no link to ${t.href}`)
      return out('not planned: the link is not in the body')
    }
    change = { siteId: row.site_id, url: t.url, objectType: 'rcg_blog_post', objectId: post!.id, kind: 'internal_link', field: 'content', before: post!.body, after, liveBeforeHash: seoLiveValueHash(post!.body) }
  } else {
    const f = field as SeoField
    const before = renderedField(live.html, f, t.url)
    if (before === null && f !== 'canonical') {
      if (auto.evaluated === `nofield:${row.version_hash}`) return out(`skipped: the page has no single ${f}`)
      await mark(`nofield:${row.version_hash}`, `the live page has no single ${f}`)
      return out(`not planned: no single ${f} on the page`)
    }
    let after = String(t.proposedValue ?? '').replace(/\s+/g, ' ').trim()
    if (!after && f === 'canonical') after = seoUrlKey(t.url)
    if (!after && (f === 'title' || f === 'meta_description' || f === 'h1')) {
      if (auto.evaluated === `propose:${row.version_hash}`) return out('skipped: the proposal was already refused')
      const head = seoLiveHead(live.html)
      const query = String(t.primaryQuery || '').trim() || pageQueries(ctx, t.url)[0]?.query || null
      const p = await proposeSeoValue(
        {
          field: f,
          url: t.url,
          issueId: t.issueId,
          currentValue: before || '',
          page: { title: post?.title || head.title || '', h1: renderedField(live.html, 'h1', t.url) || undefined, metaDescription: head.description || undefined, excerpt: post?.excerpt, body: post ? post.body : plain(live.html).slice(0, 8000) },
          primaryQuery: query,
          brand: { name: SEO_BRAND_LABEL, facts: ctx.kit ? kitApprovedFacts(ctx.kit) : [] },
          otherTitles: (ctx.titles || []).filter((x) => !samePage(x.url, t.url)).map((x) => x.title),
        },
        { ...deps.qa, modelTries: 1 },
      )
      if (!p.ok) {
        const c = seoProposalCard(p, { siteId: row.site_id, ticketId: row.ticket_id, url: t.url })
        await card(deps, row, c.marker, c.title, c.body)
        await mark(`propose:${row.version_hash}`, `proposal refused (${p.stage}): ${p.reason}`)
        return out(`proposal refused: ${p.stage}`, p.stage === 'model' ? { vendorStop: true } : {})
      }
      after = p.value
    }
    if (f === 'title' && row.lane === 'pr' && after && !after.endsWith(PAGE_TITLE_SUFFIX) && `${after}${PAGE_TITLE_SUFFIX}`.length <= 60) after = `${after}${PAGE_TITLE_SUFFIX}`
    const b = f === 'canonical' ? seoUrlKey(before || '', t.url) : String(before)
    change = {
      siteId: row.site_id,
      url: t.url,
      objectType: row.lane === 'direct' ? 'rcg_blog_post' : 'route',
      objectId: row.lane === 'direct' ? post!.id : path,
      kind: seoChangeKindFor(f),
      field: f,
      before: b,
      after,
      liveBeforeHash: seoLiveValueHash(b),
    }
  }
  const vh = seoChangeVersionHash(change)
  if (auto.evaluated === vh) return out('skipped: this exact version was already evaluated')

  // Facts: every URL a check needs, the crawl's titles, Search Console, the kit, the page's H1s.
  const fetches: Record<string, { status: number; location?: string | null }> = {}
  for (const u of seoChangeUrlsToFetch(change)) {
    const r = await deps.fetchRaw(u)
    if (r) fetches[u] = { status: r.status, location: r.location }
  }
  const h1Count = countH1(live.html)
  const facts: SeoPreflightFacts = {
    fetches,
    ...(ctx.titles ? { siteTitles: ctx.titles } : {}),
    ...(ctx.gsc ? { gsc: { rows: ctx.gsc } } : {}),
    ...(ctx.kit ? { kit: ctx.kit } : {}),
    page: { h1Count, templateH1: row.lane === 'direct' ? h1Count >= 1 : true },
    ...(swap ? { links: { mustLinkTo: [String(t.finalUrl)], mustNotLinkTo: [String(t.href)] } } : {}),
  }
  const pq = field && field !== 'canonical' ? String(t.primaryQuery || '').trim() || pageQueries(ctx, t.url)[0]?.query || '' : ''
  if (pq) facts.primaryQuery = pq
  const pf = await preflightSeoChange({ input: { change, facts }, stage: 'approve', now: () => now })
  if (pf.record.status !== 'passed') {
    const failing = (pf.record.attempts.at(-1)?.failures || []).map((x) => x.checkId)
    const sys = pf.systemFix
    const marker = sys.length === 1 ? `${sys[0].marker}:${row.ticket_id}` : `rcg-seo-preflight:${row.ticket_id}`
    const key = await card(deps, row, marker, sys.length === 1 ? sys[0].title : `RCG SEO preflight: ${failing.length} checks fail on ${change.url}`, [`Held: the SEO preflight is not all green on version ${vh.slice(0, 12)}. Nothing was approved or written.`, ...sys.map((s) => s.body)].join('\n'))
    await transition(q, row.id, { from: row.state, versionHash: row.version_hash }, { state: 'preflight_failed', preflight_record: pf.record, ...(key ? { system_fix_card: key } : {}) }, entry(now, 'approve', `preflight failed: ${failing.join(', ')}`))
    await patchAuto(q, row.id, row.version_hash, { evaluated: vh, outcome: `preflight failed: ${failing.join(', ')}`.slice(0, 300) })
    return out(`preflight_failed: ${failing.join(', ')}`)
  }

  const before = await captureSeoScreenshots(deps.screenshotter, { kind: 'url', url: change.url }, SEO_QA_VIEWPORTS)
  const afterHtml = previewField(live.html, swap ? 'content' : (field as SeoField), change.after, swap ? { href: String(t.href), finalUrl: String(t.finalUrl) } : undefined)
  const after = await captureSeoScreenshots(deps.screenshotter, seoAfterTarget('direct', { templateHtml: afterHtml, baseUrl: SEO_ORIGIN }), SEO_QA_VIEWPORTS)
  const shotsMissing = missingSeoViewports(before).length + missingSeoViewports(after).length > 0
  const head = seoLiveHead(live.html)
  const serp = seoSerpSnippet(change, { title: head.title || '', meta: head.description || '' })
  const qa = await runSeoFinalQa(
    { change, preflight: pf.record, preflightStage: 'approve', lane: row.lane === 'pr' ? 'pr' : 'direct', before, after, serp, brand: { name: SEO_BRAND_LABEL, ...(ctx.kit ? { facts: kitApprovedFacts(ctx.kit) } : {}) }, gscQueries: pageQueries(ctx, change.url) },
    deps.qa,
  )
  const qaStored = { ...qa, versionHash: vh }
  if (qa.status === 'passed') {
    let ok = false
    try {
      ok = await transition(
        q,
        row.id,
        { from: row.state, versionHash: row.version_hash },
        {
          state: 'approved',
          version_hash: vh,
          before_hash: change.liveBeforeHash,
          before_value: change.before,
          after_value: change.after,
          object_type: change.objectType,
          object_id: change.objectId,
          field: change.field,
          url: change.url,
          preflight_record: pf.record,
          qa_result: qaStored,
        },
        entry(now, 'approve', `approved by ${SEO_AUTO_ACTOR}: preflight all green and Gemini final QA passed on version ${vh.slice(0, 12)}`),
      )
    } catch (err) {
      if ((err as { code?: string }).code !== '23505') throw err
      await mark(vh, 'not approved: another change already carries this exact version')
      return out('duplicate version')
    }
    if (!ok) return out('skipped: the row changed while it was checked')
    await patchAuto(q, row.id, vh, { approvedBy: SEO_AUTO_ACTOR, approvedAt: now.toISOString(), evaluated: vh, outcome: 'approved' })
    return out('approved')
  }
  if (qa.status === 'failed') {
    const key = await card(deps, row, `rcg-seo-gemini:${row.ticket_id}`, `RCG SEO Gemini final QA failed on ${change.url}`, `Held: the Gemini final QA failed on version ${vh.slice(0, 12)} (${seoFinalQaDetail(qa)}). Nothing was approved or written.`)
    await transition(q, row.id, { from: row.state, versionHash: row.version_hash }, { state: 'failed', preflight_record: pf.record, qa_result: qaStored, ...(key ? { system_fix_card: key } : {}) }, entry(now, 'approve', `Gemini final QA failed: ${seoFinalQaDetail(qa)}`))
    await patchAuto(q, row.id, row.version_hash, { evaluated: vh, outcome: `qa failed: ${seoFinalQaDetail(qa)}`.slice(0, 300) })
    return out('failed: Gemini final QA')
  }
  await card(deps, row, `rcg-seo-qa-error:${row.ticket_id}`, `RCG SEO final QA could not run on ${change.url}`, `The Gemini final QA did not run on version ${vh.slice(0, 12)}: ${seoFinalQaDetail(qa)}. Nothing was approved or written; the run stopped asking the model.`)
  await mark(vh, `qa ${qa.status}: ${seoFinalQaDetail(qa)}`)
  return out(`qa ${qa.status}`, { vendorStop: !shotsMissing })
}

// ------------------------------------------------------------------------------------------------- apply (direct)

function localParts(now: Date, tz: string) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat(SITE_LOCALE, { timeZone: tz, hour12: false, weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(now).map((p) => [p.type, p.value]))
  return { weekday: String(parts.weekday), h: Number(parts.hour) % 24, y: Number(parts.year), m: Number(parts.month), d: Number(parts.day) }
}
export function inChangeWindow(now: Date): boolean {
  const p = localParts(now, SEO_APPLY_LIMITS.timezone)
  return !['Sat', 'Sun'].includes(p.weekday) && p.h >= SEO_APPLY_LIMITS.windowStartHour && p.h < SEO_APPLY_LIMITS.windowEndHour
}
/** Midnight New York of `now`'s local day (the "per day" throttle). */
export function startOfSiteDay(now: Date): Date {
  const p = localParts(now, SEO_APPLY_LIMITS.timezone)
  const guess = new Date(Date.UTC(p.y, p.m - 1, p.d, 5))
  const off = localParts(guess, SEO_APPLY_LIMITS.timezone).h
  return new Date(guess.getTime() - off * 3_600_000)
}

export type ApplyOutcome = { id: string; ticket: string; outcome: string }

/** The value the post stores for a change now (its meta.seo override, or its body), for the stale and undo checks. */
function storedValue(post: { body: string; meta: Record<string, any> }, field: string): string {
  if (field === 'content') return post.body
  const seo = post.meta?.seo && typeof post.meta.seo === 'object' ? post.meta.seo : {}
  return typeof seo[field] === 'string' ? seo[field] : ''
}

async function writePost(q: Query, postId: string, field: string, value: string | null): Promise<void> {
  if (field === 'content') {
    await q(`update ${BLOG_TABLE} set body_markdown = $2, updated_by = $3, updated_at = now() where id = $1`, [postId, value ?? '', SEO_AUTO_ACTOR])
    return
  }
  if (!(RCG_POST_SEO_FIELDS as readonly string[]).includes(field)) throw new Error(`not a post SEO field: ${field}`)
  // One key of meta.seo: set it, or remove it (undo to the template value).
  await q(
    value === null
      ? `update ${BLOG_TABLE} set meta = jsonb_set(coalesce(meta, '{}'::jsonb), '{seo}', coalesce(meta->'seo', '{}'::jsonb) - $2), updated_by = $3, updated_at = now() where id = $1`
      : `update ${BLOG_TABLE} set meta = jsonb_set(coalesce(meta, '{}'::jsonb), '{seo}', coalesce(meta->'seo', '{}'::jsonb) || jsonb_build_object($2::text, $4::text)), updated_by = $3, updated_at = now() where id = $1`,
    value === null ? [postId, field, SEO_AUTO_ACTOR] : [postId, field, SEO_AUTO_ACTOR, value],
  )
}

/** The claim, the stale check, ONE write to the post, the undo snapshot. Only on the stored approval for this version. */
export async function applyApprovedChange(q: Query, row: SeoChangeRow, deps: SeoApplyDeps): Promise<ApplyOutcome> {
  const now = deps.now()
  const out = (outcome: string): ApplyOutcome => ({ id: row.id, ticket: row.ticket_id, outcome })
  if (row.lane !== 'direct' || row.state !== 'approved' || row.object_type !== 'rcg_blog_post') return out('skipped: not an approved direct-lane post change')
  const auto = autoOf(row)
  if (auto.approvedBy !== SEO_AUTO_ACTOR || row.preflight_record?.fingerprint !== row.version_hash || (row.qa_result as { versionHash?: string } | null)?.versionHash !== row.version_hash || row.qa_result?.status !== 'passed')
    return out('skipped: no approval on this exact version')
  const claimed = await transition(q, row.id, { from: 'approved', versionHash: row.version_hash }, { state: 'applying', claimed_at: 'now' })
  if (!claimed) return out('skipped: claimed by another run')
  const post = await postBySlug(q, row.url)
  const live = await deps.fetchRaw(row.url)
  const liveNow = row.field === 'content' ? post?.body ?? null : live && live.status === 200 ? renderedField(live.html, row.field as SeoField, row.url) : null
  const beforeNow = row.field === 'canonical' && liveNow ? seoUrlKey(liveNow, row.url) : liveNow
  if (!post || post.id !== row.object_id || beforeNow === null || seoLiveValueHash(beforeNow) !== row.before_hash) {
    await transition(q, row.id, { from: 'applying', versionHash: row.version_hash }, { state: 'stale' }, entry(now, 'apply', 'stale: the live value changed since the change was planned; nothing written'))
    return out('stale')
  }
  const snapshot = JSON.stringify({ field: row.field, value: row.field === 'content' ? post.body : storedValue(post, row.field) || null })
  await writePost(q, post.id, row.field, String(row.after_value))
  await transition(
    q,
    row.id,
    { from: 'applying', versionHash: row.version_hash },
    { state: 'applied', applied_at: now.toISOString(), before_content: snapshot, written_hash: sha256(String(row.after_value)) },
    entry(now, 'apply', `written: ${row.field} of /blog/${post.slug}`),
  )
  return out('written')
}

// --------------------------------------------------------------------------------------------------- verify

export type VerifyOutcome = { id: string; ticket: string; outcome: 'verified' | 'retry' | 'waiting' | 'undone' | 'undo_refused'; detail: string }

function liveShows(row: SeoChangeRow, html: string): { ok: boolean; detail: string } {
  if (row.field === 'content') {
    const t = row.ticket
    const has = (h: string) => html.includes(`href="${h}"`) || html.includes(`href="${new URL(h, SEO_ORIGIN).toString()}"`)
    const ok = has(String(new URL(String(t.finalUrl), SEO_ORIGIN).pathname)) || has(String(t.finalUrl))
    const old = has(String(t.href))
    return ok && !old ? { ok: true, detail: 'the post links to the final URL' } : { ok: false, detail: old ? `the post still links to ${t.href}` : 'the post does not link to the final URL' }
  }
  const got = renderedField(html, row.field as SeoField, row.url)
  const want = row.field === 'canonical' ? seoUrlKey(String(row.after_value), row.url) : String(row.after_value)
  return got === want ? { ok: true, detail: `${row.field} is live` } : { ok: false, detail: `${row.field} is "${got ?? '(none)'}", not "${want}"` }
}

/** Re-check the live page at +10m, +1h and +6h after the write; still not showing at +6h: auto-undo and one card. */
export async function verifyAppliedChange(q: Query, row: SeoChangeRow, deps: SeoApplyDeps): Promise<VerifyOutcome> {
  const now = deps.now()
  const out = (outcome: VerifyOutcome['outcome'], detail: string): VerifyOutcome => ({ id: row.id, ticket: row.ticket_id, outcome, detail })
  const appliedAt = row.applied_at ? Date.parse(row.applied_at) : NaN
  if (!Number.isFinite(appliedAt)) return out('waiting', 'no applied_at')
  const attempts = [...row.verify_attempts]
  const n = attempts.length
  const sched = SEO_APPLY_LIMITS.verifyMinutes
  if (n < sched.length && now.getTime() < appliedAt + sched[n] * 60_000) return out('waiting', `verify ${n + 1} due at ${new Date(appliedAt + sched[n] * 60_000).toISOString()}`)
  const live = await deps.fetchRaw(row.url)
  const v = live && live.status === 200 ? liveShows(row, live.html) : { ok: false, detail: `the page answered ${live?.status ?? 'nothing'}` }
  attempts.push({ n: n + 1, at: now.toISOString(), ok: v.ok, detail: v.detail })
  if (v.ok) {
    await transition(q, row.id, { from: 'applied', versionHash: row.version_hash }, { state: 'verified', verified_at: now.toISOString(), verify_attempts: attempts }, entry(now, 'verify', v.detail))
    return out('verified', v.detail)
  }
  if (attempts.length < sched.length) {
    await transition(q, row.id, { from: 'applied', versionHash: row.version_hash }, { verify_attempts: attempts, state: 'applied' }, entry(now, 'verify', `not live yet (${attempts.length}/${sched.length}): ${v.detail}`))
    return out('retry', v.detail)
  }
  // Auto-undo: only while the post still stores exactly what the lane wrote.
  const post = await postBySlug(q, row.url)
  const snap = (() => {
    try {
      return JSON.parse(String(row.before_content)) as { field: string; value: string | null }
    } catch {
      return null
    }
  })()
  if (!post || !snap || sha256(storedValue(post, row.field)) !== row.written_hash) {
    const key = await card(deps, row, `rcg-seo-undo-refused:${row.ticket_id}`, `RCG SEO: ${row.field} on ${row.url} not live at +6h and the undo is refused`, `The write is not live 6 hours later, and the post no longer stores exactly what the lane wrote, so it was not undone. Last check: ${v.detail}.`)
    await transition(q, row.id, { from: 'applied', versionHash: row.version_hash }, { state: 'failed', verify_attempts: attempts, ...(key ? { system_fix_card: key } : {}) }, entry(now, 'undo', 'undo refused: the post changed since the write'))
    return out('undo_refused', v.detail)
  }
  await writePost(q, post.id, row.field, snap.value)
  const key = await card(deps, row, `rcg-seo-undone:${row.ticket_id}`, `RCG SEO: ${row.field} on ${row.url} auto-undone (not live at +6h)`, `The write was not live at +10m, +1h and +6h (${attempts.map((a) => a.detail).join('; ')}), so it was undone from the snapshot. No manual step: the change re-plans after the cause is fixed.`)
  await transition(q, row.id, { from: 'applied', versionHash: row.version_hash, writtenHash: String(row.written_hash) }, { state: 'undone', undone_at: now.toISOString(), verify_attempts: attempts, ...(key ? { system_fix_card: key } : {}) }, entry(now, 'undo', `auto-undone: ${v.detail}`))
  return out('undone', v.detail)
}

// ------------------------------------------------------------------------------------------------------ the job

export type SeoApplyReport = { paused: boolean; synced: { inserted: number; dismissed: number }; approvals: ApproveOutcome[]; applies: ApplyOutcome[]; deferred: Array<{ ticket: string; reason: string }>; verifies: VerifyOutcome[]; stoppedAt?: string }

/** The engine's tickets now (rcg.seo_workspace.engine.fixTickets). */
export async function engineTickets(q: Query): Promise<SeoTicket[]> {
  const row = await getSeoRow(q)
  const list = (row.engine?.fixTickets || []) as SeoTicket[]
  return Array.isArray(list) ? list : []
}

/**
 * GET /api/cron/seo-apply (the route has already passed auth, SEO_PRODUCTION_ENABLED and readiness): sync, approve
 * (direct lane), apply in the window under the throttle, verify (also while paused).
 */
export async function runSeoApplyJob(q: Query, deps: SeoApplyDeps, prPaths: ReadonlySet<string>): Promise<SeoApplyReport> {
  const now = deps.now()
  const writesLive = seoSiteWriteGate('rcg seo-apply', { env: deps.env })
  const report: SeoApplyReport = { paused: !writesLive, synced: { inserted: 0, dismissed: 0 }, approvals: [], applies: [], deferred: [], verifies: [] }
  report.synced = await syncProposals(q, await engineTickets(q), prPaths)

  if (writesLive) {
    const ctx = await seoContext(q)
    const pending = (await listChanges(q, 'direct', ['proposed', 'stale'], 50)).filter(needsApproval)
    for (const row of pending.slice(0, SEO_APPLY_LIMITS.approvalsPerRun)) {
      const o = await autoApproveChange(q, row, deps, ctx)
      report.approvals.push(o)
      if (o.vendorStop) {
        report.stoppedAt = `approve ${row.ticket_id}: ${o.outcome}`
        break
      }
    }
    const approved = await listChanges(q, 'direct', ['approved'], 50)
    if (!inChangeWindow(now)) for (const r of approved) report.deferred.push({ ticket: r.ticket_id, reason: 'outside the change window (weekdays 9:00-16:00 New York)' })
    else {
      let left = Math.max(0, SEO_APPLY_LIMITS.perSitePerDay - (await countAppliesSince(q, startOfSiteDay(now))))
      let done = 0
      for (const r of approved) {
        if (done >= SEO_APPLY_LIMITS.appliesPerRun || left <= 0) {
          report.deferred.push({ ticket: r.ticket_id, reason: left <= 0 ? `the site had ${SEO_APPLY_LIMITS.perSitePerDay} writes today` : 'run limit' })
          continue
        }
        if (await appliedToObjectSince(q, r.object_id, new Date(now.getTime() - SEO_APPLY_LIMITS.perPostDays * 86_400_000), r.id)) {
          report.deferred.push({ ticket: r.ticket_id, reason: `the post had a write in the last ${SEO_APPLY_LIMITS.perPostDays} days` })
          continue
        }
        const a = await applyApprovedChange(q, (await getChange(q, r.id)) || r, deps)
        report.applies.push(a)
        if (a.outcome === 'written') {
          done++
          left--
        }
      }
    }
  }
  for (const r of await listChanges(q, 'direct', ['applied'], 50)) report.verifies.push(await verifyAppliedChange(q, r, deps))
  return report
}

export { SEO_WORKSPACE }
