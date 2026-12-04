/**
 * PLAT-871: RCG has no clients, so the Analytics desk shows no client control and no client
 * wording, in any state. Fixtures only: no database, no network.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import '../../../../test/react-global'
import { renderToStaticMarkup } from 'react-dom/server'
import { NuqsTestingAdapter } from 'nuqs/adapters/testing'
import type { MetricId } from '@hskrg/contracts'
import { WorkspaceView, resolveState, type QueryOutcome, type WorkspaceViewProps } from '@hskrg/analytics-workspace'
import { RcgAnalyticsDesk, RcgAnalyticsWorkspace } from '@/components/staff/desks/analytics-desk'

const TODAY = new Date('2026-12-04T15:00:00Z')
const never = () => new Promise<Response>(() => {})

test('the RCG desk renders no client control, even when the URL asks for a client', () => {
  for (const search of ['', '?clientId=acme', '?clientId=acme&brandId=rcg&by=platform']) {
    const html = renderToStaticMarkup(
      <NuqsTestingAdapter searchParams={search}>
        <RcgAnalyticsWorkspace fetcher={never} now={TODAY} />
      </NuqsTestingAdapter>,
    )
    assert.match(html, /<h1[^>]*>Analytics<\/h1>/)
    assert.doesNotMatch(html, /client/i, `client wording with "${search}"`)
    assert.doesNotMatch(html, /acme/)
  }
})

test('the not-set-up state says nothing about clients either', () => {
  const html = renderToStaticMarkup(<RcgAnalyticsDesk missing={['HSKRG_RCG_KEY is not set on this deploy.']} />)
  assert.match(html, /not set up yet/)
  assert.doesNotMatch(html, /client/i)
})

test('with numbers loaded, the vendored workspace shows totals and a trend, and nothing by client', () => {
  const metrics: MetricId[] = ['social.posts_published', 'outbound.emails_sent', 'outbound.replies']
  const scope = { level: 'brand' as const, grantedLevel: 'brand' as const, brandId: 'rcg', clientId: null }
  const rows = metrics.map((metricId, i) => ({ brandId: 'rcg', clientId: '*', period: '2026-11-20', metricId, value: 7 + i, nMeasured: 1, asOf: null }))
  const answer: QueryOutcome = { kind: 'ok', json: { ok: true, ready: true, scope, rows, prior: [], priorRange: { from: '2026-10-09', to: '2026-11-05' }, query: { metrics, from: '2026-11-06', to: '2026-12-03', grain: 'day', groupBy: 'total' } } }
  const base: WorkspaceViewProps = {
    title: 'Analytics',
    r: resolveState({ brandId: null, clientId: null, from: null, to: null, metric: null, focus: null, grain: 'day', compare: 'prior' }, { metrics, today: TODAY }),
    dim: 'client',
    kpi: answer,
    breakdown: answer,
    labels: { brand: () => 'RCG', client: (_b, c) => c },
    brands: [{ id: 'rcg', label: 'RCG' }],
    metricChoices: metrics,
    today: TODAY,
    set: (() => Promise.resolve(new URLSearchParams())) as WorkspaceViewProps['set'],
    onExport: () => {},
    exportBusy: false,
    exportMessage: null,
    hasClients: false,
  }
  const html = renderToStaticMarkup(<WorkspaceView {...base} />)
  assert.doesNotMatch(html, /client/i)
  assert.match(html, /Social posts published/)
  assert.match(html, /trend<\/h2>/)
  assert.match(html, /Totals only/)
  assert.doesNotMatch(html, /<caption[^>]*>By /)
})
