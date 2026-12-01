'use client'

/**
 * Pool tab: add or import contacts with an email and the public page that shows it (PLAT-537).
 * The server runs the free check (format, public source URL, MX). Nothing is sent from here.
 */
import { useState } from 'react'
import { Button } from './button'
import { CONTACT_CSV_HEADER } from '@hskrg/rcg'

type Result = { companyName: string; email: string; status: string; action?: string; error?: string }

export function RcgPoolAddContacts({ onSaved }: { onSaved: () => void }) {
  const [open, setOpen] = useState(false)
  const [csv, setCsv] = useState(`${CONTACT_CSV_HEADER}\n`)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [out, setOut] = useState<{ results: Result[]; errors: { line: number; error: string }[] } | null>(null)

  const submit = async () => {
    setBusy(true)
    setErr('')
    try {
      const r = await fetch('/api/staff/pool', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ csv }),
      })
      const body = await r.json().catch(() => ({}))
      if (!r.ok) setErr(body.error || 'Could not add contacts.')
      else {
        setOut({ results: body.results || [], errors: body.errors || [] })
        onSaved()
      }
    } finally {
      setBusy(false)
    }
  }

  if (!open) {
    return (
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        Add contacts
      </Button>
    )
  }
  return (
    <div className="w-full space-y-2 rounded-xl border border-[#E2E2E2] bg-white p-3">
      <p className="text-sm font-semibold">Add contacts (CSV paste, one row or many)</p>
      <p className="text-xs text-[#5A6070]">
        Only addresses the person or company published themselves. Put the page that shows the address in email_source_url.
        Never guess or build an address: if one was guessed, set guessed to yes and it stays blocked. A public source plus an MX
        pass is saved as verified; no source is saved as deduced. Nothing is sent from here.
      </p>
      <p className="text-xs text-[#5A6070]">
        pool_type and program: company (defunct_data, enterprise_data, video_data); expert (expert for micro1, mercor, alignerr,
        turing, outlier); creator (sideshift, launchpoint; country US, CA or AU). Creator pages are opened one URL at a time by
        hand; CA and AU creators only with a published business or booking address in conspicuous_publication_source.
      </p>
      <textarea
        className="h-32 w-full rounded-lg border p-2 font-mono text-xs"
        aria-label="Contacts CSV"
        value={csv}
        onChange={(e) => setCsv(e.target.value)}
      />
      <div className="flex gap-2">
        <Button size="sm" disabled={busy} onClick={() => void submit()}>
          {busy ? 'Checking…' : 'Check and save'}
        </Button>
        <Button size="sm" variant="outline" onClick={() => setOpen(false)}>
          Close
        </Button>
      </div>
      {err ? <p className="text-sm text-red-700">{err}</p> : null}
      {out ? (
        <ul className="space-y-0.5 text-xs">
          {out.errors.map((e) => (
            <li key={`e${e.line}`} className="text-red-700">
              Line {e.line}: {e.error}
            </li>
          ))}
          {out.results.map((r, i) => (
            <li key={`r${i}`} className={r.error ? 'text-red-700' : ''}>
              {r.companyName} · {r.email} · {r.error ? r.error : `${r.status} (${r.action})`}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
