"use client";

/**
 * RCG Pool desk (PLAT-577 R3). Moved from the hskrg.com Referrals desk Pool tab
 * (platform components/staff/rob-referrals-desk.tsx PoolPanel) with the same behaviour:
 * filters, CSV export, Add contacts, Verify (dry run) and Verify and save. Ready mirrors
 * coldEmailDecision (@hskrg/rcg isReady). Nothing is sent from this desk.
 * PLAT-538: creator pool, Programs panel (link, kit, sequence and counts per pool), program filter,
 * and Move selected to another program of the same pool type.
 */
import { useCallback, useEffect, useState } from "react";
import {
  EMAIL_VERIFICATION,
  MAX_VERIFY_ROWS,
  PAYOUT_TIER_LABEL,
  PAYOUT_TIERS,
  POOL_TYPES,
  PROSPECT_STATUSES,
  ROB_PROGRAMS,
  assignableProgramValues,
  isReady,
  programForProspect,
  isSuppressed,
  type PoolFilters,
  type PoolProspect,
  type PoolType,
  type RobJobLink,
  type RobProgramStats,
} from "@hskrg/rcg";
import { Button } from "./button";
import { RcgPoolAddContacts } from "./add-contacts";
import { RcgProgramsPanel } from "./programs-panel";

type PoolData = {
  prospects: PoolProspect[]
  suppressed: string[]
  counts: { total: number; ready: number; suppressed: number }
  files?: { filename: string; csv: string }[]
  programs?: RobProgramStats[]
  unmapped?: number
  jobLinks?: RobJobLink[]
  jobLinksReady?: boolean
}

function downloadCsv(filename: string, csv: string) {
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function RcgPoolDesk() {
  const [filters, setFilters] = useState<PoolFilters>({})
  const [data, setData] = useState<PoolData | null>(null)
  const [err, setErr] = useState('')
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [verifying, setVerifying] = useState(false)
  const [verifyOut, setVerifyOut] = useState<{
    results: Array<{ id?: string; contactName?: string; contactTitle?: string; reason?: string; email?: string; sourceUrl?: string; status?: string }>
    skipped: string[]
    saved: boolean
    errors: string[]
  } | null>(null)
  const [reloadKey, setReloadKey] = useState(0)
  const [moveTo, setMoveTo] = useState('')
  const [moveNote, setMoveNote] = useState('')

  const query = useCallback(
    (extra = '') => {
      const q = new URLSearchParams()
      for (const [k, v] of Object.entries(filters)) if (v) q.set(k, v)
      return `/api/staff/pool?${q.toString()}${extra}`
    },
    [filters],
  )

  useEffect(() => {
    let live = true
    void fetch(query(), { cache: 'no-store' })
      .then(async (r) => ({ ok: r.ok, body: await r.json().catch(() => ({})) }))
      .then(({ ok, body }) => {
        if (!live) return
        if (!ok) setErr(body.error || 'Could not load the pool.')
        else {
          setErr('')
          setData(body as PoolData)
        }
      })
    return () => {
      live = false
    }
  }, [query, reloadKey])

  const exportAll = async () => {
    const r = await fetch(query('&export=1'), { cache: 'no-store' })
    const body = (await r.json().catch(() => ({}))) as PoolData & { error?: string }
    if (!r.ok) return setErr(body.error || 'Export failed.')
    for (const f of body.files || []) downloadCsv(f.filename, f.csv)
  }

  const toggle = (id: string) =>
    setSelected((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  // PLAT-537: the server reads the selected rows from the pool and runs the free check; persist saves it.
  const verifySelected = async (persist = false) => {
    setVerifying(true)
    setErr('')
    try {
      const r = await fetch('/api/staff/pool/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: [...selected].slice(0, MAX_VERIFY_ROWS), persist }),
      })
      const body = await r.json().catch(() => ({}))
      if (!r.ok) setErr(body.error || 'Verify failed.')
      else {
        const name = (id: string) => (data?.prospects || []).find((p) => p.id === id)?.companyName || id
        setVerifyOut({
          results: body.results || [],
          skipped: ((body.skipped as string[]) || []).map(name),
          saved: persist,
          errors: ((body.saved as { id: string; error?: string }[]) || []).filter((x) => x.error).map((x) => `${name(x.id)}: ${x.error}`),
        })
        if (persist) setReloadKey((k) => k + 1)
      }
    } finally {
      setVerifying(false)
    }
  }

  // PLAT-538: move the selected rows (all one pool type) to another program of that pool type.
  const selectedRows = (data?.prospects || []).filter((p) => selected.has(p.id))
  const selectedTypes = [...new Set(selectedRows.map((p) => p.poolType))]
  const moveType: PoolType | null = selectedTypes.length === 1 ? selectedTypes[0] : null
  const moveSelected = async () => {
    if (!moveType || !moveTo) return
    setErr('')
    setMoveNote('')
    const r = await fetch('/api/staff/pool/assign', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: selectedRows.map((p) => p.id), poolType: moveType, program: moveTo }),
    })
    const body = await r.json().catch(() => ({}))
    if (!r.ok || body.ok === false) setErr(body.error || 'Could not move the rows.')
    else {
      setMoveNote(`Moved ${(body.moved || []).length} rows to ${moveTo}.`)
      setSelected(new Set())
      setReloadKey((k) => k + 1)
    }
  }

  const set = (k: keyof PoolFilters, v: string) => setFilters((f) => ({ ...f, [k]: v }))
  const sup = new Set(data?.suppressed || [])
  const text = (k: keyof PoolFilters, label: string) => (
    <input
      className="w-32 rounded-lg border px-2 py-1 text-sm"
      placeholder={label}
      aria-label={label}
      value={filters[k] || ''}
      onChange={(e) => set(k, e.target.value)}
    />
  )
  const pick = (k: keyof PoolFilters, label: string, opts: readonly string[], show?: (o: string) => string) => (
    <select className="rounded-lg border px-2 py-1 text-sm" aria-label={label} value={filters[k] || ''} onChange={(e) => set(k, e.target.value)}>
      <option value="">{label}: all</option>
      {opts.map((o) => (
        <option key={o} value={o}>
          {show ? show(o) : o}
        </option>
      ))}
    </select>
  )

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {pick('poolType', 'Pool', POOL_TYPES)}
        {pick('program', 'Program', ROB_PROGRAMS.map((p) => p.id), (o) => ROB_PROGRAMS.find((p) => p.id === o)?.label || o)}
        {text('skillCluster', 'Skill cluster')}
        {pick('payoutTier', 'Tier', PAYOUT_TIERS, (o) => PAYOUT_TIER_LABEL[o as keyof typeof PAYOUT_TIER_LABEL])}
        {pick('status', 'Status', PROSPECT_STATUSES)}
        {pick('verification', 'Verification', EMAIL_VERIFICATION)}
        {text('source', 'Source')}
        {text('country', 'Country')}
        <Button size="sm" variant="outline" onClick={() => void exportAll()}>
          Export CSVs
        </Button>
        <Button size="sm" variant="outline" disabled={selected.size === 0 || verifying} onClick={() => void verifySelected(false)}>
          {verifying ? 'Verifying…' : `Verify selected (dry run) · ${selected.size}`}
        </Button>
        <Button size="sm" variant="outline" disabled={selected.size === 0 || verifying} onClick={() => void verifySelected(true)}>
          {`Verify and save · ${selected.size}`}
        </Button>
        <RcgPoolAddContacts onSaved={() => setReloadKey((k) => k + 1)} />
      </div>
      {selected.size > 0 ? (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {moveType ? (
            <>
              <select className="rounded-lg border px-2 py-1 text-sm" aria-label="Move to program" value={moveTo} onChange={(e) => setMoveTo(e.target.value)}>
                <option value="">Move {moveType} rows to program…</option>
                {assignableProgramValues(moveType).map((v) => (
                  <option key={v} value={v}>
                    {v === 'expert' ? 'expert (micro1)' : v}
                  </option>
                ))}
              </select>
              <Button size="sm" variant="outline" disabled={!moveTo} onClick={() => void moveSelected()}>
                {`Move selected · ${selectedRows.length}`}
              </Button>
            </>
          ) : (
            <span className="text-[#5A6070]">Select rows of one pool type to move them to another program.</span>
          )}
        </div>
      ) : null}
      {moveNote ? <p className="text-xs text-[#5A6070]">{moveNote}</p> : null}
      {data?.programs ? (
        <RcgProgramsPanel
          programs={data.programs}
          unmapped={data.unmapped || 0}
          jobLinks={data.jobLinks || []}
          jobLinksReady={Boolean(data.jobLinksReady)}
          onFilter={(id) => set('program', id)}
          onChanged={() => setReloadKey((k) => k + 1)}
        />
      ) : null}
      {selected.size > MAX_VERIFY_ROWS ? (
        <p className="text-xs text-[#5A6070]">Only the first {MAX_VERIFY_ROWS} selected rows are verified per run.</p>
      ) : null}
      {err ? <p className="text-sm text-red-700">{err}</p> : null}
      {data ? (
        <p className="text-sm text-[#5A6070]">
          {data.counts.total} prospects · {data.counts.ready} ready · {data.counts.suppressed} suppressed (excluded from ready)
        </p>
      ) : null}
      {data && data.prospects.length === 0 ? (
        <p className="rounded-xl border border-[#E2E2E2] bg-white p-4 text-sm text-[#5A6070]">
          The pool is empty. No prospects are queued{Object.values(filters).some(Boolean) ? ' for these filters' : ' yet'}.
          Nothing is sent from this view.
        </p>
      ) : null}
      {data && data.prospects.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-[#E2E2E2] bg-white">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F4EE] text-[#5A6070]">
              <tr>
                <th className="px-2 py-1.5" />
                {['Company', 'Pool', 'Program / cluster', 'Tier', 'Status', 'Contact', 'Email', 'Verification', 'Source', 'Country', 'Flag'].map((h) => (
                  <th key={h} className="px-2 py-1.5 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.prospects.map((p) => (
                <tr key={p.id} className="border-t border-[#E2E2E2]">
                  <td className="px-2 py-1.5">
                    <input type="checkbox" aria-label={`Select ${p.companyName}`} checked={selected.has(p.id)} onChange={() => toggle(p.id)} />
                  </td>
                  <td className="px-2 py-1.5">{p.companyName}</td>
                  <td className="px-2 py-1.5">{p.poolType}</td>
                  <td className="px-2 py-1.5">{[programForProspect(p)?.label || p.program, p.skillCluster].filter(Boolean).join(' / ')}</td>
                  <td className="px-2 py-1.5">{PAYOUT_TIER_LABEL[p.payoutTier]}</td>
                  <td className="px-2 py-1.5">{p.status}</td>
                  <td className="px-2 py-1.5">{[p.contactName, p.contactTitle].filter(Boolean).join(' / ')}</td>
                  <td className="px-2 py-1.5">{p.email || ''}</td>
                  <td className="px-2 py-1.5">{p.emailVerificationStatus}</td>
                  <td className="px-2 py-1.5">{p.source}</td>
                  <td className="px-2 py-1.5">{p.country}</td>
                  <td className="px-2 py-1.5">{isSuppressed(p, sup) ? 'Suppressed' : isReady(p, sup) ? 'Ready' : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {verifyOut ? (
        <div className="space-y-2 rounded-xl border border-[#E2E2E2] bg-white p-3">
          <p className="text-sm font-semibold">
            {verifyOut.saved ? 'Verify results (saved to the pool; nothing sent)' : 'Verify results (dry run: nothing sent, nothing saved)'}
          </p>
          {verifyOut.errors.map((e) => (
            <p key={e} className="text-xs text-red-700">
              {e}
            </p>
          ))}
          {verifyOut.skipped.length > 0 ? (
            <p className="text-xs text-[#5A6070]">Skipped (program not mapped): {verifyOut.skipped.join(', ')}</p>
          ) : null}
          <table className="w-full text-left text-xs">
            <thead className="text-[#5A6070]">
              <tr>
                {['Prospect', 'Contact', 'Reason', 'Email', 'Source', 'Status'].map((h) => (
                  <th key={h} className="px-2 py-1 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {verifyOut.results.map((r, i) => (
                <tr key={r.id || i} className="border-t border-[#E2E2E2]">
                  <td className="px-2 py-1">{(data?.prospects || []).find((p) => p.id === r.id)?.companyName || r.id}</td>
                  <td className="px-2 py-1">{[r.contactName, r.contactTitle].filter(Boolean).join(' / ')}</td>
                  <td className="px-2 py-1">{r.reason}</td>
                  <td className="px-2 py-1">{r.email}</td>
                  <td className="px-2 py-1">{r.sourceUrl}</td>
                  <td className="px-2 py-1">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  )
}

