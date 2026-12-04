"use client";

/**
 * RCG Staff alerts (PLAT-871 line 6): the alert rows with Mute / Unmute, the Open / Muted view and
 * the Staff-wide banner. The same flow as Business Rocket's (staff-alerts-list, staff-notifications-view,
 * staff-alert-banner), in RCG's colours and first person. Mute needs a note; the until-date is
 * optional (blank mutes until the alert changes). No native dialogs.
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
// React in scope so the list also renders under the node test runner (classic JSX there).
import React, { useState } from "react";
import type { MutedStaffNotification, StaffNotification } from "@hskrg/staff-app";

const MUTES_API = "/api/staff/notifications/mutes";
const NOTIFICATIONS = "/staff/notifications";

type Item = StaffNotification | MutedStaffNotification;

export function RcgAlertsList({ items, muted = false, onChanged }: { items: readonly Item[]; muted?: boolean; onChanged: () => void }) {
  if (!items.length) {
    return (
      <p data-alerts-empty className="text-sm text-[#4a5568]">
        {muted ? "Nothing is muted." : "Nothing is open. Everything I watch is working."}
      </p>
    );
  }
  return (
    <ul className="m-0 list-none space-y-2 p-0" data-alerts={muted ? "muted" : "open"}>
      {items.map((n) => (
        <RcgAlertRow key={n.id} item={n} onChanged={onChanged} />
      ))}
    </ul>
  );
}

function RcgAlertRow({ item, onChanged }: { item: Item; onChanged: () => void }) {
  const mute = "mute" in item ? item.mute : null;
  const [form, setForm] = useState(false);
  const [note, setNote] = useState("");
  const [until, setUntil] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(init: RequestInit, url = MUTES_API) {
    setBusy(true);
    setError("");
    try {
      const r = await fetch(url, { ...init, headers: { "Content-Type": "application/json" } });
      const j = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) throw new Error(j.error || "I could not save that.");
      setForm(false);
      setNote("");
      setUntil("");
      onChanged();
    } catch (e) {
      setError(e instanceof Error ? e.message : "I could not save that.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <li data-alert={item.id} data-severity={item.severity} className="rounded-xl border border-[#e2ddd3] bg-white p-3 text-sm text-[#1a2744]">
      <span className={item.severity === "error" ? "font-semibold text-[#9b2c2c]" : "font-semibold text-[#8a6a3c]"}>{item.severity === "error" ? "Error" : "Warning"}</span> ·{" "}
      <Link href={item.href} className="underline">
        {item.title}
      </Link>
      {item.firstSeen ? <span className="text-[#4a5568]"> · first seen {item.firstSeen.slice(0, 16).replace("T", " ")} UTC</span> : null}{" "}
      {mute ? (
        <button type="button" disabled={busy} className="ml-1 text-xs font-semibold underline" onClick={() => void send({ method: "DELETE" }, `${MUTES_API}?id=${encodeURIComponent(item.id)}`)}>
          Unmute
        </button>
      ) : (
        <button type="button" className="ml-1 text-xs font-semibold underline" aria-expanded={form} onClick={() => setForm((v) => !v)}>
          {form ? "Cancel" : "Mute"}
        </button>
      )}
      {mute ? (
        <p className="mt-1 text-xs text-[#4a5568]">
          Muted by {mute.mutedBy} on {mute.mutedAt.slice(0, 16).replace("T", " ")} UTC
          {mute.until ? `, until ${mute.until.slice(0, 10)}` : ", until it changes"}: {mute.note}
        </p>
      ) : null}
      {form && !mute ? (
        <form
          className="mt-2 flex flex-wrap items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void send({ method: "POST", body: JSON.stringify({ id: item.id, note, until: until ? `${until}T23:59:59.999Z` : null }) });
          }}
        >
          <label className="flex min-w-[14rem] flex-1 flex-col text-xs text-[#4a5568]">
            Note (required)
            <input
              required
              minLength={3}
              maxLength={500}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Why I already know about this"
              className="mt-1 rounded border border-[#e2ddd3] px-2 py-1 text-sm text-[#1a2744]"
            />
          </label>
          <label className="flex flex-col text-xs text-[#4a5568]">
            Until (optional)
            <input type="date" value={until} onChange={(e) => setUntil(e.target.value)} className="mt-1 rounded border border-[#e2ddd3] px-2 py-1 text-sm text-[#1a2744]" />
          </label>
          <button type="submit" disabled={busy || note.trim().length < 3} className="rounded bg-[#1a2744] px-3 py-1 text-xs font-semibold text-white disabled:opacity-50">
            Mute
          </button>
          <span className="w-full text-xs text-[#4a5568]">A muted alert leaves the banner count. If the alert changes, it comes back.</span>
        </form>
      ) : null}
      {error ? (
        <p role="alert" className="mt-1 text-xs text-[#9b2c2c]">
          {error}
        </p>
      ) : null}
    </li>
  );
}

/** /staff/notifications body: Open and Muted filters. */
export function RcgNotificationsView({ filter, open, muted }: { filter: "open" | "muted"; open: StaffNotification[]; muted: MutedStaffNotification[] }) {
  const router = useRouter();
  const tab = (id: "open" | "muted", label: string) => (
    <Link
      href={id === "open" ? NOTIFICATIONS : `${NOTIFICATIONS}?filter=muted`}
      aria-current={filter === id ? "page" : undefined}
      className={filter === id ? "rounded bg-[#1a2744] px-3 py-1 text-xs font-semibold text-white no-underline" : "rounded border border-[#e2ddd3] bg-white px-3 py-1 text-xs font-semibold text-[#1a2744] no-underline"}
    >
      {label}
    </Link>
  );
  return (
    <>
      <div className="mt-4 flex gap-2">
        {tab("open", `Open (${open.length})`)}
        {tab("muted", `Muted (${muted.length})`)}
      </div>
      <div className="mt-4">
        <RcgAlertsList items={filter === "muted" ? muted : open} muted={filter === "muted"} onChanged={() => router.refresh()} />
      </div>
    </>
  );
}

/** Staff-wide banner: counts open, unmuted alerts only, links to Notifications; Show opens the list with Mute in place. */
export function RcgAlertBanner({ text, open, muted }: { text: string | null; open: StaffNotification[]; muted: MutedStaffNotification[] }) {
  const router = useRouter();
  const [show, setShow] = useState(false);
  if (!text) return null;
  return (
    <div data-alert-banner className="border-b border-[#e2ddd3] bg-[#f7f4ee] px-4 py-2 text-sm text-[#1a2744]">
      <Link href={NOTIFICATIONS} className="font-semibold underline">
        {text}
      </Link>{" "}
      <button type="button" className="ml-2 text-xs underline" aria-expanded={show} onClick={() => setShow((v) => !v)}>
        {show ? "Hide" : "Show"}
      </button>
      {show ? (
        <div className="mt-2">
          <RcgAlertsList items={open} onChanged={() => router.refresh()} />
          {muted.length ? (
            <Link href={`${NOTIFICATIONS}?filter=muted`} className="mt-2 inline-block text-xs underline">
              {muted.length} muted
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
