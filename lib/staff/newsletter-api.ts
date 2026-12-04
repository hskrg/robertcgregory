/**
 * RCG Nurture sequences API (PLAT-871 line 8), the Business Rocket route
 * (web/app/api/staff/newsletter/route.ts) on RCG's database. Owners only (401/403 first).
 *
 * GET  /api/staff/newsletter   { ready, missing, databaseReady, mailReady, mailMissing, campaigns, overview, me, signups, writerReady }
 * POST /api/staff/newsletter   { action, ... } the shared desk's actions
 *
 * Works before the tables and the mail settings exist: GET answers 200 with ready:false and what is
 * missing; every POST answers 503 "not set up" with the same list. Save as active is the start
 * switch, pressed by me: it is refused until mail can send, runs the copy checklist, then starts the
 * people waiting in the sequence (the daily job sends). Nothing else here starts mail.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { newsletterOpenUsageLine, preflightNewsletterCopy } from '@hskrg/newsletter'
import { staffApiGate } from './access'
import type { Query } from './data/query'
import { newsletterFrom, newsletterMailReadiness } from './newsletter/mail'
import { rcgNewsletterRules } from './newsletter/rules'
import { enrolWaiting } from './newsletter/send'
import {
  bulkSubscribers,
  createCampaign,
  emptyOverview,
  exportSubscribersCsv,
  getCampaignMetrics,
  getOverview,
  getSubscriberDripProgress,
  getSubscriberEvents,
  importSubscribers,
  listCampaigns,
  listSubscribers,
  monthUsage,
  newsletterReadiness,
  normalizeSteps,
  saveCampaign,
  signupSummary,
  type CampaignStatus,
  type Readiness,
} from './newsletter/store'

type Env = Record<string, string | undefined>
const NO_STORE = { 'Cache-Control': 'private, no-store' }
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: NO_STORE })

export const NEWSLETTER_NOT_SET_UP = 'Nurture sequences are not set up yet.'
const notSetUp = (r: Readiness) => json({ error: `${NEWSLETTER_NOT_SET_UP} ${r.missing.join(' ')}`, ready: false, databaseReady: false, missing: r.missing }, 503)
/** Database errors never show their text (it can name tables and hosts). */
const refused = (err: unknown) => {
  const code = err && typeof err === 'object' && 'code' in err ? String((err as { code: unknown }).code) : ''
  return json({ error: `The RCG database refused that${/^[0-9A-Z]{5}$/.test(code) ? ` (${code})` : ''}.` }, 503)
}

/** Later parts add actions (Write emails for me, Send test) without touching this file's gate. */
export type NewsletterExtraAction = (input: { body: Record<string, unknown>; q: Query; env: Env; email: string; req: NextRequest }) => Promise<NextResponse>
export type NewsletterDeps = { fetch?: typeof fetch; actions?: Readonly<Record<string, NewsletterExtraAction>>; mailBuilt?: boolean }

export async function newsletterGet(req: NextRequest, env: Env, q: Query | null, deps: NewsletterDeps = {}): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const mail = newsletterMailReadiness(env, deps.mailBuilt)
  const r = await newsletterReadiness(q)
  if (!r.ready || !q) return json({ ready: false, missing: r.missing, databaseReady: false, mailReady: mail.ready, mailMissing: mail.missing, campaigns: [], overview: null })
  try {
    const [campaigns, overview, used, signups] = await Promise.all([listCampaigns(q, newsletterFrom(env)?.email || ''), getOverview(q), monthUsage(q), signupSummary(q)])
    const meters = [newsletterOpenUsageLine('Newsletter', used.newsletters), newsletterOpenUsageLine('Drip', used.drips)]
    // me: the signed-in owner, the one address Send test to me goes to. signups: sources and who is waiting.
    return json({ ready: true, missing: [], databaseReady: true, mailReady: mail.ready, mailMissing: mail.missing, campaigns, overview: { ...(overview || emptyOverview()), meters }, me: g.email, signups, writerReady: Boolean(String(env.OPENAI_API_KEY || '').trim()) })
  } catch (e) {
    return refused(e)
  }
}

export async function newsletterPost(req: NextRequest, env: Env, q: Query | null, deps: NewsletterDeps = {}): Promise<NextResponse> {
  const g = staffApiGate(req, env)
  if ('response' in g) return g.response
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null
  const action = typeof body?.action === 'string' ? body.action : ''
  if (!body || !action) return json({ error: 'Missing action.' }, 400)
  const r = await newsletterReadiness(q)
  if (!r.ready || !q) return notSetUp(r)
  const s = (v: unknown) => (v == null ? '' : String(v))
  const opt = (v: unknown) => (v ? String(v) : undefined)

  try {
    if (action === 'create') {
      const result = await createCampaign(q, s(body.name))
      return 'error' in result ? json({ error: result.error }, 400) : json({ ok: true, id: result.id })
    }

    if (action === 'save') {
      const status: CampaignStatus = body.status === 'active' ? 'active' : 'draft'
      const steps = normalizeSteps(body.steps)
      if (!steps) return json({ error: 'Each email needs a subject and a body. The first email sends right away, so its wait is 0 days.' }, 400)
      const id = s(body.id)
      let saveSteps = steps
      if (status === 'active') {
        // Save as active is the start switch. It needs mail that can send, and copy that passes.
        const mail = newsletterMailReadiness(env, deps.mailBuilt)
        if (!mail.ready) return json({ error: `I can't start this sequence yet. ${mail.missing.join(' ')} Save it as a draft until then.`, mailReady: false, mailMissing: mail.missing }, 409)
        const overrideReason = typeof body.overrideReason === 'string' ? body.overrideReason.trim().slice(0, 1000) : ''
        const pf = await preflightNewsletterCopy({
          campaignId: id,
          campaignName: s(body.name) || id,
          steps,
          fromName: newsletterFrom(env)?.name || 'Rob Gregory',
          brand: await rcgNewsletterRules(q),
          fetch: deps.fetch ?? globalThis.fetch,
          // Every RCG Staff user is an owner, so the signed-in owner may pass copy with a reason.
          override: overrideReason ? { by: g.email, reason: overrideReason } : null,
          announceFailures: false,
        })
        if (!pf.ok) return json({ error: `Preflight blocks this sequence until these pass: ${pf.problems.join(' ')}`, problems: pf.problems }, 400)
        saveSteps = pf.steps.map((st, i) => ({ stepIndex: i, waitDays: st.waitDays, subject: st.subject, body: st.body, isActive: st.isActive !== false }))
      }
      const result = await saveCampaign(q, { id, name: s(body.name), status, downloadPath: s(body.downloadPath), steps: saveSteps, by: g.email })
      if ('error' in result) return json({ error: result.error }, 400)
      // My press on Save as active also starts the people already waiting in the sequence.
      const started = status === 'active' ? await enrolWaiting(q, id) : 0
      return json({ ok: true, ...(status === 'active' ? { started } : {}) })
    }

    if (action === 'listSubscribers') {
      return json({ ok: true, ...(await listSubscribers(q, { q: opt(body.q), status: opt(body.status), campaignId: opt(body.campaignId), limit: Math.min(Number(body.limit) || 100, 200), offset: Number(body.offset) || 0 })) })
    }
    if (action === 'subscriberEvents') return json({ ok: true, events: await getSubscriberEvents(q, s(body.subscriberId)) })
    if (action === 'subscriberDripProgress' || action === 'dripProgress') return json({ ok: true, progress: await getSubscriberDripProgress(q, s(body.subscriberId)) })
    if (action === 'campaignMetrics') return json({ ok: true, metrics: await getCampaignMetrics(q, s(body.campaignId || body.id)) })

    if (action === 'bulkSubscribers') {
      const bulk = s(body.bulkAction)
      if (bulk !== 'unsubscribe' && bulk !== 'delete' && bulk !== 'resubscribe') return json({ error: 'Unknown bulk action.' }, 400)
      return json({ ok: true, ...(await bulkSubscribers(q, { ids: Array.isArray(body.ids) ? body.ids.map(String) : [], action: bulk })) })
    }

    if (action === 'importSubscribers') {
      const result = await importSubscribers(q, { campaignId: s(body.campaignId), csv: s(body.csv).slice(0, 2_000_000), by: g.email })
      return 'error' in result ? json({ error: result.error }, 400) : json({ ok: true, ...result })
    }

    if (action === 'exportSubscribers') return json({ ok: true, csv: await exportSubscribersCsv(q, { q: opt(body.q), status: opt(body.status) }) })

    const extra = deps.actions?.[action]
    if (extra) return await extra({ body, q, env, email: g.email, req })
  } catch (e) {
    return refused(e)
  }
  return json({ error: 'Unknown action.' }, 400)
}
