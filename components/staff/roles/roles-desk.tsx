"use client";

/**
 * RCG Roles desk (PLAT-576). The approval queue for robertcgregory.com/find-projects (was /roles, PLAT-677).
 * Tabs: Needs link, Pending approval, Live, Archived. Rob edits the title, field, own-words summary,
 * bullets, official pay (with its source) and social draft, picks a saved link, and Approves.
 * Nothing shows on the site until Approve. Links are picked from saved links only, never typed.
 * Run sync now reads the Mercor and micro1 public sitemaps; Quick add covers the manual platforms.
 */
import { useCallback, useEffect, useState } from "react";
import {
  PLATFORM_SPECS,
  PRODUCT_HANDLING,
  PRODUCT_HANDLING_LABEL,
  ROLE_DOMAINS,
  ROLE_PLATFORMS,
  ROLE_STATUS_LABEL,
  ROLE_STATUSES,
  type LinkKind,
  type ReferralRole,
  type RoleStatus,
} from "@/lib/roles/catalog";
import { Button } from "../pool/button";

type DeskRole = ReferralRole & {
  linkOk: boolean;
  linkOptions: { linkKind: Exclude<LinkKind, "">; linkRef: string; label: string }[];
  problems: string[];
};
type DeskData = { ready: boolean; jobLinksReady: boolean; roles: DeskRole[] };

const input = "w-full rounded-lg border px-2 py-1 text-sm";

async function call(method: "POST" | "PATCH", url: string, body: object) {
  const r = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const out = await r.json().catch(() => ({}));
  return { ok: r.ok && out.ok !== false, out } as { ok: boolean; out: { error?: string; problems?: string[]; platforms?: unknown[] } };
}

function RoleEditor({ role, onDone }: { role: DeskRole; onDone: () => void }) {
  const [f, setF] = useState({
    title: role.title,
    domain: role.domain,
    candidatePay: role.candidatePay,
    paySourceUrl: role.paySourceUrl,
    summary: role.summary,
    highlights: role.highlights.join("\n"),
    socialDraft: role.socialDraft,
    link: role.linkKind && role.linkRef ? `${role.linkKind}|${role.linkRef}` : "",
    payoutText: role.payoutText,
    creatorFeeText: role.creatorFeeText,
    productHandling: role.productHandling,
  });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string[]>([]);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const act = async (action: "save" | "approve" | "archive" | "restore") => {
    setBusy(true);
    setErr([]);
    const [linkKind, linkRef] = f.link ? f.link.split("|") : ["", ""];
    const fields = {
      title: f.title,
      domain: f.domain,
      candidatePay: f.candidatePay,
      paySourceUrl: f.paySourceUrl,
      summary: f.summary,
      highlights: f.highlights,
      socialDraft: f.socialDraft,
      linkKind,
      linkRef,
      payoutText: f.payoutText,
      creatorFeeText: f.creatorFeeText,
      productHandling: f.productHandling,
    };
    try {
      const { ok, out } = await call("PATCH", "/api/staff/roles", { id: role.id, action, fields: action === "archive" || action === "restore" ? {} : fields });
      if (!ok) setErr([out.error || "Could not save.", ...(out.problems || [])]);
      else onDone();
    } finally {
      setBusy(false);
    }
  };

  const ugc = role.type === "ugc";
  return (
    <div className="grid gap-3 border-t border-[#E2E2E2] bg-[#FBFAF7] p-3 text-sm md:grid-cols-2">
      <div className="space-y-2">
        <label className="block">
          Title <input className={input} value={f.title} onChange={set("title")} />
        </label>
        <label className="block">
          Field
          <select className={input} value={f.domain} onChange={set("domain")}>
            {ROLE_DOMAINS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label className="block">
          Summary in your own words (2 to 4 sentences, shown on the site)
          <textarea className={input} rows={4} value={f.summary} onChange={set("summary")} />
        </label>
        <label className="block">
          Bullets (up to 5, one per line)
          <textarea className={input} rows={4} value={f.highlights} onChange={set("highlights")} />
        </label>
        <label className="block">
          Official candidate pay, exactly as listed (optional)
          <input className={input} value={f.candidatePay} onChange={set("candidatePay")} />
        </label>
        <label className="block">
          Pay source (official listing link)
          <input className={input} value={f.paySourceUrl} onChange={set("paySourceUrl")} placeholder="https://" />
        </label>
        {ugc ? (
          <>
            <label className="block">
              Payout terms as listed (never a referral bonus)
              <input className={input} value={f.payoutText} onChange={set("payoutText")} />
            </label>
            <label className="block">
              Platform fee as listed
              <input className={input} value={f.creatorFeeText} onChange={set("creatorFeeText")} />
            </label>
            <label className="block">
              Product
              <select className={input} value={f.productHandling} onChange={set("productHandling")}>
                {PRODUCT_HANDLING.map((p) => (
                  <option key={p || "none-set"} value={p}>
                    {p ? PRODUCT_HANDLING_LABEL[p] : "Not stated"}
                  </option>
                ))}
              </select>
            </label>
          </>
        ) : null}
        <label className="block">
          Apply link (saved links only)
          <select className={input} value={f.link} onChange={set("link")}>
            <option value="">No saved link yet</option>
            {role.linkOptions.map((o) => (
              <option key={`${o.linkKind}|${o.linkRef}`} value={`${o.linkKind}|${o.linkRef}`}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        {!role.linkOptions.length ? (
          <p className="text-xs text-amber-800">
            {PLATFORM_SPECS[role.platform].label} has no saved link yet.{" "}
            {role.platform === "alignerr" || role.platform === "turing"
              ? "Save a per-job link on the Pool desk Programs panel, then pick it here."
              : "Its link needs to be added to the /go map first."}
          </p>
        ) : null}
        <label className="block">
          Social draft (Staff only, for later)
          <textarea className={input} rows={3} value={f.socialDraft} onChange={set("socialDraft")} />
        </label>
      </div>
      <div className="space-y-2">
        <p className="font-semibold">
          Public listing{" "}
          {role.sourceUrl ? (
            <a className="underline" href={role.sourceUrl} target="_blank" rel="noreferrer">
              open
            </a>
          ) : null}
        </p>
        {role.sourceChanged ? <p className="text-amber-800">The listing changed since the summary was written. Re-check the summary.</p> : null}
        <pre className="max-h-96 overflow-auto whitespace-pre-wrap rounded-lg border bg-white p-2 font-sans text-xs">
          {role.sourceDescription || "No listing text saved. Paste it from the public page if you want it here."}
        </pre>
        <p className="text-xs text-[#5A6070]">Staff only. Never copied to the site: write the summary in your own words.</p>
        {role.problems.length ? (
          <ul className="list-disc pl-4 text-xs text-amber-800">
            {role.problems.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        ) : null}
        {err.length ? (
          <ul className="list-disc pl-4 text-xs text-red-700">
            {err.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        ) : null}
        <div className="flex flex-wrap gap-2">
          {role.status === "archived" ? (
            <Button size="sm" variant="outline" disabled={busy} onClick={() => void act("restore")}>
              Restore to queue
            </Button>
          ) : (
            <>
              <Button size="sm" variant="outline" disabled={busy} onClick={() => void act("save")}>
                Save
              </Button>
              <Button size="sm" disabled={busy} onClick={() => void act("approve")}>
                {role.status === "approved" ? "Save and keep live" : "Approve (publish live)"}
              </Button>
              <Button size="sm" variant="outline" disabled={busy} onClick={() => void act("archive")}>
                Archive
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function QuickAdd({ onDone }: { onDone: () => void }) {
  const manual = ROLE_PLATFORMS.filter((p) => PLATFORM_SPECS[p].discovery === "manual");
  const [f, setF] = useState({ platform: manual[0] as string, title: "", sourceUrl: "", externalId: "", domain: "Generalist", sourceDescription: "" });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const add = async () => {
    setBusy(true);
    setErr("");
    try {
      const { ok, out } = await call("POST", "/api/staff/roles", f);
      if (!ok) setErr(out.error || "Could not add the role.");
      else {
        setF({ ...f, title: "", sourceUrl: "", externalId: "", sourceDescription: "" });
        onDone();
      }
    } finally {
      setBusy(false);
    }
  };
  return (
    <details className="rounded-lg border bg-white p-3 text-sm">
      <summary className="cursor-pointer font-semibold">Quick add (Alignerr, Turing, Outlier and UGC platforms)</summary>
      <div className="mt-2 grid gap-2 md:grid-cols-3">
        <label>
          Platform
          <select className={input} value={f.platform} onChange={set("platform")}>
            {manual.map((p) => (
              <option key={p} value={p}>
                {PLATFORM_SPECS[p].label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Title <input className={input} value={f.title} onChange={set("title")} />
        </label>
        <label>
          Field
          <select className={input} value={f.domain} onChange={set("domain")}>
            {ROLE_DOMAINS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label>
          Public listing link <input className={input} value={f.sourceUrl} onChange={set("sourceUrl")} placeholder="https://" />
        </label>
        <label>
          Job id (optional) <input className={input} value={f.externalId} onChange={set("externalId")} />
        </label>
        <label className="md:col-span-3">
          Listing text (Staff only, optional)
          <textarea className={input} rows={3} value={f.sourceDescription} onChange={set("sourceDescription")} />
        </label>
      </div>
      <p className="mt-1 text-xs text-[#5A6070]">The role lands in the queue. Pick its saved link and write the summary there, then Approve.</p>
      <Button className="mt-2" size="sm" disabled={busy} onClick={() => void add()}>
        Add to queue
      </Button>
      {err ? <p className="text-red-700">{err}</p> : null}
    </details>
  );
}

export function RcgRolesDesk() {
  const [data, setData] = useState<DeskData | null>(null);
  const [err, setErr] = useState("");
  const [tab, setTab] = useState<RoleStatus>("pending_approval");
  const [open, setOpen] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [syncNote, setSyncNote] = useState("");

  const load = useCallback(async () => {
    const r = await fetch("/api/staff/roles", { cache: "no-store" });
    const out = await r.json().catch(() => ({}));
    if (!r.ok) setErr(out.error || "Could not load roles.");
    else {
      setErr("");
      setData(out as DeskData);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  const sync = async () => {
    setSyncing(true);
    setSyncNote("");
    try {
      const { ok, out } = await call("POST", "/api/staff/roles/sync", {});
      const rows = (out.platforms || []) as { platform: string; error: string; sitemapJobs: number; added: number; needsLink: number; archived: number; closed: number; deferred: number; archiveSkipped: string; unchanged?: number; changed?: number; requeued?: number; disallowed?: number }[];
      setSyncNote(
        ok
          ? rows
              .map((p) => `${p.platform}: ${p.error || `${p.sitemapJobs} in sitemap, ${p.added} queued, ${p.needsLink} need a link, ${p.archived + p.closed} archived, ${p.changed ?? 0} changed (${p.requeued ?? 0} back to the queue), ${p.unchanged ?? 0} unchanged, ${p.deferred} wait for the next run${p.disallowed ? `, ${p.disallowed} skipped by robots.txt` : ""}${p.archiveSkipped ? `. ${p.archiveSkipped}` : ""}`}`)
              .join(" · ")
          : out.error || "Sync failed.",
      );
      await load();
    } finally {
      setSyncing(false);
    }
  };

  if (err) return <p className="text-red-700">{err}</p>;
  if (!data) return <p>Loading roles…</p>;
  const rows = data.roles.filter((r) => r.status === tab);
  return (
    <div className="space-y-3">
      {!data.ready ? (
        <p className="rounded-lg border border-amber-300 bg-amber-50 p-2 text-sm text-amber-900">
          Roles need the PLAT-576 database step (db/plat-576-referral-roles.sql) first.
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-2">
        {ROLE_STATUSES.map((s) => (
          <Button key={s} size="sm" variant={tab === s ? "default" : "outline"} onClick={() => setTab(s)}>
            {ROLE_STATUS_LABEL[s]} ({data.roles.filter((r) => r.status === s).length})
          </Button>
        ))}
        <Button size="sm" variant="outline" disabled={syncing || !data.ready} onClick={() => void sync()}>
          {syncing ? "Syncing…" : "Run sync now"}
        </Button>
        <a className="text-sm underline" href="/find-projects" target="_blank" rel="noreferrer">
          View Find projects (/find-projects)
        </a>
      </div>
      {syncNote ? <p className="text-xs text-[#5A6070]">{syncNote}</p> : null}
      <QuickAdd onDone={() => void load()} />
      {rows.length === 0 ? <p className="text-sm text-[#5A6070]">Nothing in {ROLE_STATUS_LABEL[tab]}.</p> : null}
      <ul className="divide-y rounded-lg border bg-white">
        {rows.map((r) => (
          <li key={r.id}>
            <button type="button" className="flex w-full flex-wrap items-center gap-2 p-2 text-left text-sm" onClick={() => setOpen(open === r.id ? null : r.id)}>
              <span className="font-semibold">{r.title || "(no title)"}</span>
              <span className="text-[#5A6070]">
                {PLATFORM_SPECS[r.platform].label} · {r.domain}
                {r.externalId ? ` · ${r.externalId}` : ""}
              </span>
              {r.linkOk ? null : <span className="text-amber-800">needs link</span>}
              {r.sourceChanged ? <span className="text-amber-800">listing changed</span> : null}
              {r.status !== "archived" && r.problems.length ? <span className="text-amber-800">{r.problems.length} to fix</span> : null}
              {r.status === "archived" && r.archivedReason ? <span className="text-[#5A6070]">({r.archivedReason.replace("_", " ")})</span> : null}
            </button>
            {open === r.id ? (
              <RoleEditor
                role={r}
                onDone={() => {
                  setOpen(null);
                  void load();
                }}
              />
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
