"use client";

/**
 * "Pick from my gallery" on Write (PLAT-871 line 7): the stills already on my posts, for the
 * channel and date I am writing for, each labelled UNIQUE, RECYCLED or WAIT (the 90-day rule).
 * In the page, no browser dialog. Picking only fills the form; nothing is saved until Save draft.
 */
import React, { useEffect, useState } from "react";
import type { RcgGalleryItem } from "@/lib/staff/data/gallery";
import { Button } from "../pool/button";

type Payload = { items?: RcgGalleryItem[]; rules?: string[]; error?: string; missing?: string[] };

const CHIP: Record<RcgGalleryItem["label"], string> = {
  UNIQUE: "border-[#1a2744] bg-[#1a2744] text-white",
  RECYCLED: "border-[#b8956a] bg-[#f7f4ee] text-[#1a2744]",
  WAIT: "border-[#e2ddd3] bg-white text-[#4a5568]",
};

export function GalleryGrid({ items, picked, onPick }: { items: readonly RcgGalleryItem[]; picked: string; onPick: (item: RcgGalleryItem) => void }) {
  if (!items.length) {
    return (
      <p data-gallery-empty className="text-sm text-[#4a5568]">
        My gallery is empty: no image post has a picture yet. I add pictures by uploading one here, or with Fill the rest of my month on the Queue.
      </p>
    );
  }
  return (
    <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-4" data-gallery-items>
      {items.map((i) => (
        <li key={i.id} data-gallery-item={i.label} className={`rounded-lg border bg-white p-2 text-xs ${picked === i.url ? "border-[#b8956a] ring-2 ring-[#b8956a]" : "border-[#e2ddd3]"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={i.url} alt={i.name} loading="lazy" className={`aspect-square w-full rounded object-cover ${i.pickable ? "" : "opacity-50"}`} />
          <p className="mt-1 line-clamp-2 font-semibold text-[#1a2744]">{i.name}</p>
          <p className="mt-1">
            <span className={`rounded border px-1.5 py-0.5 text-[10px] font-bold tracking-wide ${CHIP[i.label]}`}>{i.label}</span>
          </p>
          <p className="mt-1 text-[#4a5568]">{i.pickable ? i.note : i.whyNot}</p>
          {i.credit ? <p className="mt-1 text-[#4a5568]">{i.credit}</p> : null}
          <button type="button" disabled={!i.pickable} aria-pressed={picked === i.url} onClick={() => onPick(i)} className="mt-2 rounded bg-[#1a2744] px-2 py-1 font-semibold text-white disabled:opacity-40">
            {picked === i.url ? "Picked" : "Use this picture"}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function RcgGalleryPicker({ network, format, date, postId, picked, onPick }: { network: string; format: string; date: string; postId: string; picked: string; onPick: (item: RcgGalleryItem) => void }) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState<Payload | null>(null);
  useEffect(() => {
    if (!open) return;
    let live = true;
    setData(null);
    const qs = new URLSearchParams({ network, format, ...(date ? { date } : {}), ...(postId ? { post: postId } : {}) });
    fetch(`/api/staff/social/gallery?${qs}`, { cache: "no-store" })
      .then(async (r) => (await r.json().catch(() => ({ error: "I could not read my gallery." }))) as Payload)
      .catch(() => ({ error: "I could not read my gallery." }) as Payload)
      .then((p) => live && setData(p));
    return () => {
      live = false;
    };
  }, [open, network, format, date, postId]);
  if (format !== "image") return null;
  return (
    <div data-gallery-picker className="rounded-lg border border-[#e2ddd3] bg-[#f7f4ee] p-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="outline" onClick={() => setOpen((v) => !v)}>
          {open ? "Close my gallery" : "Pick from my gallery"}
        </Button>
        <span className="text-xs text-[#4a5568]">Pictures already on my posts. A picture can run again on the same channel after 90 days.</span>
      </div>
      {open ? (
        <div className="mt-3 space-y-2" role="region" aria-label="My gallery">
          {!data ? <p className="text-sm text-[#4a5568]">Loading my gallery…</p> : null}
          {data?.error ? (
            <p role="alert" className="text-sm text-[#9b2c2c]">
              {data.error}
            </p>
          ) : null}
          {data && !data.error ? <GalleryGrid items={data.items || []} picked={picked} onPick={onPick} /> : null}
          {data?.rules?.length ? (
            <ul className="list-disc space-y-0.5 pl-5 text-xs text-[#4a5568]">
              {data.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
