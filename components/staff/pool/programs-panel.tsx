"use client";

/**
 * RCG Pool desk Programs panel (PLAT-538). One row per pool: its referral link (saved asset, per-job
 * links, or pending), the robertcgregory.com /go link where one exists, its copy kit and starter
 * sequence, and pool size, verified, ready, sent, replies and opt-outs. Per-job links (Alignerr,
 * Turing) are added here exactly as Rob pastes them. Nothing is sent from this panel.
 */
import { useState } from "react";
import {
  ROB_KIT_FILE,
  ROB_PROGRAMS,
  ROB_SOURCING_RULES,
  programLink,
  renderProgramSequence,
  type RobJobLink,
  type RobProgramStats,
} from "@hskrg/rcg";
import { Button } from "./button";

const LINK_LABEL = { asset: "Saved link", per_job: "Per-job links", pending: "Link pending" } as const

function SequencePreview({ programId, jobLinks }: { programId: string; jobLinks: RobJobLink[] }) {
  const def = ROB_PROGRAMS.find((p) => p.id === programId)
  if (!def) return null
  const job = jobLinks.find((j) => j.program === def.id && j.active) || null
  const link = programLink(def, { jobLink: job })
  // Preview only: a pending program shows the copy with a placeholder and says why there is no link.
  const touches = renderProgramSequence(def, {
    contactName: "Ana Ruiz",
    companyName: "Example Co",
    jobTitle: job?.jobTitle || "(job title)",
    link: link.url || "(no link yet)",
  })
  return (
    <div className="space-y-2 border-t border-[#E2E2E2] bg-[#FBFAF7] p-3 text-xs">
      <p className="font-semibold">
        {def.sequence.name} · kit {ROB_KIT_FILE[def.kit]}
      </p>
      {link.problem ? <p className="text-amber-800">{link.problem}</p> : null}
      <ul className="list-disc space-y-0.5 pl-4 text-[#5A6070]">
        {def.rules.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      {touches.map((t) => (
        <div key={t.stepIndex} className="rounded-lg border border-[#E2E2E2] bg-white p-2">
          <p className="font-semibold">
            Touch {t.stepIndex + 1}
            {t.stepIndex > 0 ? ` · ${t.delayDays} days after touch ${t.stepIndex}` : " · day 0"}
            {t.subject ? ` · Subject: ${t.subject}` : " · Reply in the same thread"}
          </p>
          <pre className="whitespace-pre-wrap font-sans">{t.body}</pre>
        </div>
      ))}
      <p className="text-[#5A6070]">The postal address and unsubscribe footer are added at send. Drafts are written on the Referral email desk.</p>
    </div>
  )
}

function JobLinks({ program, links, ready, onSaved }: { program: string; links: RobJobLink[]; ready: boolean; onSaved: () => void }) {
  const [jobTitle, setJobTitle] = useState("")
  const [url, setUrl] = useState("")
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState("")
  const mine = links.filter((l) => l.program === program)

  const call = async (method: "POST" | "PATCH", body: object) => {
    setBusy(true)
    setErr("")
    try {
      const r = await fetch("/api/staff/pool/job-links", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      const out = await r.json().catch(() => ({}))
      if (!r.ok || out.ok === false) setErr(out.error || "Could not save the link.")
      else {
        if (method === "POST") {
          setJobTitle("")
          setUrl("")
        }
        onSaved()
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-2 border-t border-[#E2E2E2] bg-[#FBFAF7] p-3 text-xs">
      <p className="font-semibold">Per-job links (Rob pastes each one; never guessed)</p>
      {!ready ? <p className="text-amber-800">Per-job links need the PLAT-538 database step (db/rcg_referral_programs.sql) first.</p> : null}
      {mine.length === 0 ? <p className="text-[#5A6070]">No links yet.</p> : null}
      <ul className="space-y-1">
        {mine.map((l) => (
          <li key={l.id} className={l.active ? "" : "text-[#9AA0AE] line-through"}>
            {l.jobTitle} ·{" "}
            <a className="underline" href={l.url} target="_blank" rel="noreferrer">
              {l.url}
            </a>{" "}
            <Button size="sm" variant="outline" disabled={busy} onClick={() => void call("PATCH", { id: l.id, active: !l.active })}>
              {l.active ? "Retire" : "Restore"}
            </Button>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-2">
        <input className="w-56 rounded-lg border px-2 py-1" placeholder="Job title" aria-label="Job title" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
        <input className="w-80 rounded-lg border px-2 py-1" placeholder="https://… referral link for this job" aria-label="Referral link" value={url} onChange={(e) => setUrl(e.target.value)} />
        <Button size="sm" disabled={busy || !ready} onClick={() => void call("POST", { program, jobTitle, url })}>
          Save link
        </Button>
      </div>
      {err ? <p className="text-red-700">{err}</p> : null}
    </div>
  )
}

export function RcgProgramsPanel({
  programs,
  unmapped,
  jobLinks,
  jobLinksReady,
  onFilter,
  onChanged,
}: {
  programs: RobProgramStats[]
  unmapped: number
  jobLinks: RobJobLink[]
  jobLinksReady: boolean
  onFilter: (programId: string) => void
  onChanged: () => void
}) {
  const [open, setOpen] = useState<string>("")
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold">Programs</p>
      <p className="text-xs text-[#5A6070]">{ROB_SOURCING_RULES.join(" ")} Nothing is sent from this panel.</p>
      <div className="overflow-x-auto rounded-xl border border-[#E2E2E2] bg-white">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F7F4EE] text-[#5A6070]">
            <tr>
              {["Program", "Pool", "Link", "Kit", "Pool size", "Verified", "Ready", "Sent", "Replies", "Opt-outs", ""].map((h) => (
                <th key={h} className="px-2 py-1.5 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          {programs.map((p) => (
            <tbody key={p.id}>
              <tr className="border-t border-[#E2E2E2] align-top">
                <td className="px-2 py-1.5">
                  <button type="button" className="underline" onClick={() => onFilter(p.id)}>
                    {p.label}
                  </button>
                </td>
                <td className="px-2 py-1.5">{p.poolType}</td>
                <td className="max-w-[22rem] px-2 py-1.5">
                  <span className={p.linkMode === "pending" ? "text-amber-800" : ""}>{LINK_LABEL[p.linkMode]}</span>
                  {p.linkMode === "per_job" ? ` · ${p.jobLinks} active` : null}
                  {p.assetUrl ? <span className="block break-all text-[#5A6070]">{p.assetUrl}</span> : null}
                  {p.goUrl ? (
                    <a className="block underline" href={p.goUrl} target="_blank" rel="noreferrer">
                      {p.goUrl.replace("https://", "")}
                    </a>
                  ) : null}
                  {p.linkMode === "pending" ? <span className="block text-[#5A6070]">{p.linkNote}</span> : null}
                </td>
                <td className="px-2 py-1.5">{p.kit === "ugc" ? "UGC" : "Referrals"}</td>
                <td className="px-2 py-1.5">{p.poolSize}</td>
                <td className="px-2 py-1.5">{p.verified}</td>
                <td className="px-2 py-1.5">{p.ready}</td>
                <td className="px-2 py-1.5">{p.sent}</td>
                <td className="px-2 py-1.5">{p.replies}</td>
                <td className="px-2 py-1.5">{p.optOuts}</td>
                <td className="px-2 py-1.5">
                  <Button size="sm" variant="outline" onClick={() => setOpen(open === p.id ? "" : p.id)}>
                    {open === p.id ? "Hide" : "Copy and links"}
                  </Button>
                </td>
              </tr>
              {open === p.id ? (
                <tr>
                  <td colSpan={11} className="p-0">
                    {p.linkMode === "per_job" ? <JobLinks program={p.id} links={jobLinks} ready={jobLinksReady} onSaved={onChanged} /> : null}
                    <SequencePreview programId={p.id} jobLinks={jobLinks} />
                  </td>
                </tr>
              ) : null}
            </tbody>
          ))}
        </table>
      </div>
      {unmapped > 0 ? <p className="text-xs text-amber-800">{unmapped} pool rows have a program value that is not in the catalog.</p> : null}
    </div>
  )
}
