"use client";

/**
 * RCG By hand desk (PLAT-539). The community outbound queue Rob posts by hand: Reddit subreddits,
 * Facebook groups, public forums, Slack communities and LinkedIn groups. Never Discord.
 *
 * Tabs: Today (approved drafts in communities with room this week), Drafts, Posted, Skipped, and
 * Communities (rules copied from each rules page, with the source link and date checked).
 * Each draft is rule-checked (writing.* and community.* preflight) before Approve. Nothing posts:
 * Rob copies the text, opens the community, posts by hand, then Marks posted with the live link.
 * Links are picked from the /go map or saved links only, never typed.
 * Suggestions (PLAT-658): read-only Reddit keyword alerts; Make a draft adds a comment draft.
 */
import { useCallback, useEffect, useState } from "react";
import {
  COMMUNITY_KIND_LABEL,
  COMMUNITY_KINDS,
  DRAFT_STATUS_LABEL,
  POST_TYPE_LABEL,
  POST_TYPES,
  REFERRAL_LINK_RULE_LABEL,
  REFERRAL_LINK_RULES,
  SELF_PROMO_RULE_LABEL,
  SELF_PROMO_RULES,
  type Community,
  type CommunityDraft,
  type DraftLinkKind,
  type EffectiveRules,
} from "@/lib/community/catalog";
import { Button } from "../pool/button";
import { RedditAlertsPanel } from "./reddit-alerts-panel";

type Failure = { checkId: string; title: string; reason: string };
type DeskDraft = CommunityDraft & {
  copyText: string;
  linkHref: string;
  disclosure: string;
  preflight: { pass: boolean; checks: string[]; failures: Failure[] };
};
type DeskCommunity = Community & { rules: EffectiveRules; postedThisWeek: number };
type LinkOption = { linkKind: Exclude<DraftLinkKind, "">; linkRef: string; label: string };
type DeskData = {
  ready: boolean;
  jobLinksReady: boolean;
  linkOptions: LinkOption[];
  communities: DeskCommunity[];
  drafts: DeskDraft[];
  today: string[];
};
type Tab = "today" | "draft" | "posted" | "skipped" | "communities" | "alerts";

const input = "w-full rounded-lg border px-2 py-1 text-sm";

async function call(method: "POST" | "PATCH", body: object) {
  const r = await fetch("/api/staff/community", { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const out = await r.json().catch(() => ({}));
  return { ok: r.ok && out.ok !== false, out } as { ok: boolean; out: { error?: string; problems?: string[]; review?: string[] } };
}

function Problems({ items, tone = "amber" }: { items: string[]; tone?: "amber" | "red" }) {
  if (!items.length) return null;
  return (
    <ul className={`list-disc pl-4 text-xs ${tone === "red" ? "text-red-700" : "text-amber-800"}`}>
      {items.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  );
}

function CopyBox({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="space-y-1">
      <pre className="max-h-72 overflow-auto whitespace-pre-wrap rounded-lg border bg-white p-2 font-sans text-sm">{text || "(empty)"}</pre>
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          void navigator.clipboard?.writeText(text).then(() => setDone(true));
        }}
      >
        {done ? "Copied" : "Copy text"}
      </Button>
    </div>
  );
}

function DraftEditor({ draft, community, data, onDone }: { draft: DeskDraft; community: DeskCommunity; data: DeskData; onDone: () => void }) {
  const [f, setF] = useState({
    postType: draft.postType,
    title: draft.title,
    body: draft.body,
    link: draft.linkKind && draft.linkRef ? `${draft.linkKind}|${draft.linkRef}` : "",
  });
  const [postedUrl, setPostedUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string[]>([]);
  const [note, setNote] = useState<string[]>([]);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const editable = draft.status === "draft" || draft.status === "approved";

  const act = async (action: "save" | "fix" | "approve" | "mark_posted" | "skip" | "restore") => {
    setBusy(true);
    setErr([]);
    setNote([]);
    const [linkKind, linkRef] = f.link ? f.link.split("|") : ["", ""];
    const fields = editable && action !== "mark_posted" && action !== "skip" ? { postType: f.postType, title: f.title, body: f.body, linkKind, linkRef } : {};
    try {
      const { ok, out } = await call("PATCH", { type: "draft", id: draft.id, action, fields, postedUrl });
      if (!ok) setErr([out.error || "Could not save.", ...(out.problems || [])]);
      else {
        if (action === "fix" && out.review?.length) setNote(["Fixed what code can fix. Still to do by hand:", ...out.review]);
        onDone();
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-3 border-t border-[#E2E2E2] bg-[#FBFAF7] p-3 text-sm md:grid-cols-2">
      <div className="space-y-2">
        {editable ? (
          <>
            <label className="block">
              Type
              <select className={input} value={f.postType} onChange={set("postType")}>
                {POST_TYPES.map((p) => (
                  <option key={p} value={p}>
                    {POST_TYPE_LABEL[p]}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              Title (posts only)
              <input className={input} value={f.title} onChange={set("title")} />
            </label>
            <label className="block">
              Draft, in my own words (I, my; never we or our). Put the disclosure line at the end.
              <textarea className={input} rows={9} value={f.body} onChange={set("body")} />
            </label>
            <label className="block">
              Link (from the /go map or saved links only)
              <select className={input} value={f.link} onChange={set("link")}>
                <option value="">No link (value-only)</option>
                {data.linkOptions.map((o) => (
                  <option key={`${o.linkKind}|${o.linkRef}`} value={`${o.linkKind}|${o.linkRef}`}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
            {draft.disclosure ? <p className="text-xs text-[#5A6070]">Disclosure for this draft: {draft.disclosure}</p> : null}
          </>
        ) : (
          <p className="text-[#5A6070]">
            {DRAFT_STATUS_LABEL[draft.status]}
            {draft.postedUrl ? (
              <>
                {" "}
                ·{" "}
                <a className="underline" href={draft.postedUrl} target="_blank" rel="noreferrer">
                  live post
                </a>{" "}
                {draft.postedAt ? new Date(draft.postedAt).toLocaleDateString() : ""}
              </>
            ) : null}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          {editable ? (
            <>
              <Button size="sm" variant="outline" disabled={busy} onClick={() => void act("save")}>
                Save
              </Button>
              <Button size="sm" variant="outline" disabled={busy} onClick={() => void act("fix")}>
                Fix in code
              </Button>
              {draft.status === "draft" ? (
                <Button size="sm" disabled={busy} onClick={() => void act("approve")}>
                  Approve
                </Button>
              ) : null}
              <Button size="sm" variant="outline" disabled={busy} onClick={() => void act("skip")}>
                Skip
              </Button>
            </>
          ) : draft.status === "skipped" ? (
            <Button size="sm" variant="outline" disabled={busy} onClick={() => void act("restore")}>
              Restore
            </Button>
          ) : null}
        </div>
        <Problems items={err} tone="red" />
        <Problems items={note} />
      </div>
      <div className="space-y-2">
        <p className="font-semibold">
          Copy-ready text for {community.name}{" "}
          <a className="underline" href={community.url} target="_blank" rel="noreferrer">
            Open the community
          </a>
        </p>
        <CopyBox text={draft.copyText} />
        <p className="text-xs text-[#5A6070]">{community.rules.note}</p>
        {draft.preflight.pass ? (
          <p className="text-xs text-green-800">Rules check passed ({draft.preflight.checks.length} checks).</p>
        ) : (
          <Problems items={draft.preflight.failures.map((x) => `${x.title}: ${x.reason}`)} />
        )}
        {draft.status === "approved" ? (
          <div className="space-y-1 rounded-lg border bg-white p-2">
            <p className="text-xs">Post it by hand, then paste the live link here.</p>
            <input className={input} value={postedUrl} onChange={(e) => setPostedUrl(e.target.value)} placeholder="https://" />
            <Button size="sm" disabled={busy || !postedUrl.trim()} onClick={() => void act("mark_posted")}>
              Mark posted
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function CommunityEditor({ community, onDone }: { community?: DeskCommunity; onDone: () => void }) {
  const [f, setF] = useState({
    kind: community?.kind || "reddit",
    name: community?.name || "",
    url: community?.url || "",
    rulesText: community?.rulesText || "",
    rulesSourceUrl: community?.rulesSourceUrl || "",
    rulesCheckedOn: community?.rulesCheckedOn || "",
    referralLinks: community?.referralLinks || "unknown",
    selfPromo: community?.selfPromo || "unknown",
    weeklyCap: String(community?.weeklyCap ?? 1),
    accountNote: community?.accountNote || "",
  });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const act = async (action: "save" | "skip" | "restore") => {
    setBusy(true);
    setErr("");
    const { kind, ...rest } = f;
    const fields = { ...rest, weeklyCap: Number(f.weeklyCap) };
    try {
      const { ok, out } = community
        ? await call("PATCH", { type: "community", id: community.id, action, fields: action === "save" ? fields : {} })
        : await call("POST", { type: "community", kind, ...fields });
      if (!ok) setErr(out.error || "Could not save.");
      else onDone();
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="grid gap-2 border-t border-[#E2E2E2] bg-[#FBFAF7] p-3 text-sm md:grid-cols-2">
      {!community ? (
        <label>
          Kind (Discord is excluded)
          <select className={input} value={f.kind} onChange={set("kind")}>
            {COMMUNITY_KINDS.map((k) => (
              <option key={k} value={k}>
                {COMMUNITY_KIND_LABEL[k]}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label>
        Name <input className={input} value={f.name} onChange={set("name")} placeholder="r/WorkOnline" />
      </label>
      <label className="md:col-span-2">
        Community link (from its own page) <input className={input} value={f.url} onChange={set("url")} placeholder="https://www.reddit.com/r/name/" />
      </label>
      <label className="md:col-span-2">
        Rules, copied word for word from the rules page
        <textarea className={input} rows={5} value={f.rulesText} onChange={set("rulesText")} />
      </label>
      <label>
        Rules page link <input className={input} value={f.rulesSourceUrl} onChange={set("rulesSourceUrl")} placeholder="https://" />
      </label>
      <label>
        Date checked <input className={input} type="date" value={f.rulesCheckedOn} onChange={set("rulesCheckedOn")} />
      </label>
      <label>
        Referral links
        <select className={input} value={f.referralLinks} onChange={set("referralLinks")}>
          {REFERRAL_LINK_RULES.map((r) => (
            <option key={r} value={r}>
              {REFERRAL_LINK_RULE_LABEL[r]}
            </option>
          ))}
        </select>
      </label>
      <label>
        Self-promotion
        <select className={input} value={f.selfPromo} onChange={set("selfPromo")}>
          {SELF_PROMO_RULES.map((r) => (
            <option key={r} value={r}>
              {SELF_PROMO_RULE_LABEL[r]}
            </option>
          ))}
        </select>
      </label>
      <label>
        Weekly cap (posts per 7 days)
        <input className={input} type="number" min={0} max={7} value={f.weeklyCap} onChange={set("weeklyCap")} />
      </label>
      <label>
        Account note (Reddit account age and karma needed, membership)
        <input className={input} value={f.accountNote} onChange={set("accountNote")} />
      </label>
      <p className="text-xs text-[#5A6070] md:col-span-2">
        Rules count only with the copied text, the rules page link and a date checked in the last 90 days. Until then the conservative default applies: no referral link, value first, disclosure.
      </p>
      <div className="flex flex-wrap gap-2 md:col-span-2">
        <Button size="sm" disabled={busy} onClick={() => void act("save")}>
          {community ? "Save" : "Add community"}
        </Button>
        {community ? (
          <Button size="sm" variant="outline" disabled={busy} onClick={() => void act(community.status === "active" ? "skip" : "restore")}>
            {community.status === "active" ? "Skip community" : "Restore community"}
          </Button>
        ) : null}
        {err ? <p className="text-red-700">{err}</p> : null}
      </div>
    </div>
  );
}

function NewDraft({ data, onDone }: { data: DeskData; onDone: () => void }) {
  const active = data.communities.filter((c) => c.status === "active");
  const [communityId, setCommunityId] = useState(active[0]?.id || "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  if (!active.length) return <p className="text-sm text-[#5A6070]">Add a community first (Communities tab).</p>;
  const add = async () => {
    setBusy(true);
    setErr("");
    try {
      const { ok, out } = await call("POST", { type: "draft", communityId: communityId || active[0].id, postType: "post", body: "" });
      if (!ok) setErr(out.error || "Could not add the draft.");
      else onDone();
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <select className="rounded-lg border px-2 py-1" value={communityId} onChange={(e) => setCommunityId(e.target.value)}>
        {active.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <Button size="sm" variant="outline" disabled={busy} onClick={() => void add()}>
        New draft
      </Button>
      {err ? <span className="text-red-700">{err}</span> : null}
    </div>
  );
}

export function RcgCommunityDesk() {
  const [data, setData] = useState<DeskData | null>(null);
  const [err, setErr] = useState("");
  const [tab, setTab] = useState<Tab>("today");
  const [open, setOpen] = useState<string | null>(null);

  const load = useCallback(async () => {
    const r = await fetch("/api/staff/community", { cache: "no-store" });
    const out = await r.json().catch(() => ({}));
    if (!r.ok) setErr(out.error || "Could not load By hand.");
    else {
      setErr("");
      setData(out as DeskData);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  if (err) return <p className="text-red-700">{err}</p>;
  if (!data) return <p>Loading By hand…</p>;
  const byId = new Map(data.communities.map((c) => [c.id, c]));
  const drafts =
    tab === "today" ? data.drafts.filter((d) => data.today.includes(d.id)) : tab === "communities" || tab === "alerts" ? [] : data.drafts.filter((d) => (tab === "draft" ? d.status === "draft" || d.status === "approved" : d.status === tab));
  const count = (t: Tab) => (t === "today" ? data.today.length : t === "communities" ? data.communities.length : t === "alerts" ? null : data.drafts.filter((d) => (t === "draft" ? d.status === "draft" || d.status === "approved" : d.status === t)).length);
  const label: Record<Tab, string> = { today: "Today", draft: "Drafts", posted: "Posted", skipped: "Skipped", communities: "Communities", alerts: "Suggestions" };
  const done = () => {
    setOpen(null);
    void load();
  };

  return (
    <div className="space-y-3">
      {!data.ready ? (
        <p className="rounded-lg border border-amber-300 bg-amber-50 p-2 text-sm text-amber-900">By hand needs the PLAT-539 database step (db/plat-539-community-queue.sql) first.</p>
      ) : null}
      <p className="text-xs text-[#5A6070]">Nothing here posts. Copy the text, open the community, post it yourself, then Mark posted with the live link. No Discord, and never offer DMs in a public thread.</p>
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(label) as Tab[]).map((t) => (
          <Button key={t} size="sm" variant={tab === t ? "default" : "outline"} onClick={() => setTab(t)}>
            {label[t]}
            {count(t) === null ? "" : ` (${count(t)})`}
          </Button>
        ))}
      </div>
      {tab === "alerts" ? (
        <RedditAlertsPanel onDrafted={() => void load()} />
      ) : tab === "communities" ? (
        <>
          <details className="rounded-lg border bg-white">
            <summary className="cursor-pointer p-2 text-sm font-semibold">Add a community</summary>
            <CommunityEditor onDone={done} />
          </details>
          <ul className="divide-y rounded-lg border bg-white">
            {data.communities.map((c) => (
              <li key={c.id}>
                <button type="button" className="flex w-full flex-wrap items-center gap-2 p-2 text-left text-sm" onClick={() => setOpen(open === c.id ? null : c.id)}>
                  <span className="font-semibold">{c.name}</span>
                  <span className="text-[#5A6070]">
                    {COMMUNITY_KIND_LABEL[c.kind]} · {c.postedThisWeek} of {c.weeklyCap} this week
                  </span>
                  {c.rules.copied ? <span className="text-green-800">rules checked {c.rulesCheckedOn}</span> : <span className="text-amber-800">rules not checked: conservative default</span>}
                  {c.status === "skipped" ? <span className="text-[#5A6070]">(skipped)</span> : null}
                </button>
                {open === c.id ? <CommunityEditor community={c} onDone={done} /> : null}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          {tab === "draft" ? <NewDraft data={data} onDone={() => void load()} /> : null}
          {drafts.length === 0 ? <p className="text-sm text-[#5A6070]">{tab === "today" ? "No approved drafts with room this week." : `Nothing in ${label[tab]}.`}</p> : null}
          <ul className="divide-y rounded-lg border bg-white">
            {drafts.map((d) => {
              const c = byId.get(d.communityId);
              if (!c) return null;
              return (
                <li key={d.id}>
                  <button type="button" className="flex w-full flex-wrap items-center gap-2 p-2 text-left text-sm" onClick={() => setOpen(open === d.id ? null : d.id)}>
                    <span className="font-semibold">{c.name}</span>
                    <span className="text-[#5A6070]">
                      {POST_TYPE_LABEL[d.postType]} · {DRAFT_STATUS_LABEL[d.status]}
                    </span>
                    <span className="truncate text-[#5A6070]">{d.title || d.body.slice(0, 80) || "(empty draft)"}</span>
                    {d.status === "draft" || d.status === "approved" ? (
                      d.preflight.pass ? <span className="text-green-800">rules ok</span> : <span className="text-amber-800">{d.preflight.failures.length} to fix</span>
                    ) : null}
                  </button>
                  {open === d.id ? <DraftEditor draft={d} community={c} data={data} onDone={done} /> : null}
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
