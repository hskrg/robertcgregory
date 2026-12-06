"use client";

/**
 * RCG Write (PLAT-577 R5), moved from the hskrg.com Referrals desk Write tab with PLAT-581:
 * - Link: a referral link, robertcgregory.com, or None.
 * - YouTube: a separate title box (70 max, live count), saved in the title field (PLAT-654; the first
 *   caption line until that column exists).
 * Formats follow PLAT-601's channel rules. Media uploads in parts and is conformed to the exact
 * channel size (Crop to fill or Pad to fit when the aspect differs). Saving makes a held draft;
 * nothing publishes from here.
 */
import { useEffect, useMemo, useState } from "react";
import { ROB_MEDIA_PART_BYTES, ROB_REFERRAL_ASSETS, ROB_REFERRAL_CHANNELS, robFormatsFor } from "@hskrg/rcg";
import { SocialDraftChecklist, fixGapsMessage, fixSocialGaps, type StaffFixGapsPost } from "@hskrg/social-staff";
import { Button } from "../pool/button";
import { RcgGalleryPicker } from "./gallery-picker";

const TITLE_MAX = 70;
const LINK_LABEL: Record<string, string> = { site: "robertcgregory.com", none: "None" };

export type Draft = {
  postId: string;
  network: string;
  format: string;
  link: string;
  roleId: string;
  title: string;
  caption: string;
  keepCaption: boolean;
  date: string;
  time: string;
  mediaUrl: string;
  coverUrl: string;
  /** PLAT-871 line 7: set when the picture was picked from my gallery (the post it comes from). */
  galleryPostId: string;
};

const EMPTY: Draft = {
  postId: "",
  network: "linkedin",
  format: "image",
  link: "micro1-company",
  roleId: "",
  title: "",
  caption: "",
  keepCaption: false,
  date: "",
  time: "",
  mediaUrl: "",
  coverUrl: "",
  galleryPostId: "",
};

/** PLAT-862: the form as the shared social checks read it (the same registry preflight runs). */
export function rcgDraftForChecks(d: Draft): StaffFixGapsPost {
  const image = d.format === "image";
  return {
    id: d.postId || "draft",
    channel: d.network,
    format: d.format,
    caption: d.caption,
    ...(d.network === "youtube" ? { title: d.title } : {}),
    imageUrls: image && d.mediaUrl ? [d.mediaUrl] : [],
    ...(!image && d.mediaUrl ? { videoUrl: d.mediaUrl } : {}),
    status: "draft",
  };
}

/**
 * Fix the gaps on the form: the shared code repairs only (no server route), and only the text
 * (caption, YouTube title) goes back into the form. Never saves, schedules or sends.
 */
export async function rcgFixDraftText(d: Draft, only: string[]): Promise<{ next: Draft; message: string }> {
  const r = await fixSocialGaps({}, rcgDraftForChecks(d), only);
  const next = { ...d };
  if (typeof r.changes.caption === "string") next.caption = r.changes.caption;
  if (d.network === "youtube" && typeof r.changes.title === "string") next.title = r.changes.title;
  return { next, message: fixGapsMessage(r) };
}

type Pending = { uploadId: string; parts: number; role: "media" | "cover"; message: string };

async function postJson<T>(url: string, body: unknown): Promise<{ ok: boolean; data: T & { error?: string; canCropOrPad?: boolean } }> {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return { ok: res.ok, data: (await res.json().catch(() => ({}))) as T & { error?: string; canCropOrPad?: boolean } };
}

export function RcgSocialWrite({ postId }: { postId?: string }) {
  const [d, setD] = useState<Draft>(EMPTY);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");
  const [pending, setPending] = useState<Pending | null>(null);
  const [mediaNote, setMediaNote] = useState("");
  // A gallery pick is for one channel and format; changing either drops the pick (an upload stays).
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) =>
    setD((x) => ({ ...x, ...((k === "network" || k === "format") && x.galleryPostId ? { mediaUrl: "", galleryPostId: "" } : {}), [k]: v }));
  const formats = useMemo(() => robFormatsFor(d.network), [d.network]);
  const youtube = d.network === "youtube";

  useEffect(() => {
    if (!postId) return;
    void fetch(`/api/staff/social?post=${encodeURIComponent(postId)}`, { cache: "no-store" })
      .then(async (r) => ({ ok: r.ok, body: await r.json().catch(() => ({})) }))
      .then(({ ok, body }) => {
        if (!ok) return setNotice(body.error || "Could not load that post.");
        const p = body.post as { network: string; format: string; caption: string; mediaUrls: string[]; coverUrl?: string };
        // PLAT-654: the server splits a YouTube row into its title and body (a one-paragraph caption is all body).
        const yt = body.youtube as { title: string; body: string } | undefined;
        setD({
          ...EMPTY,
          postId,
          network: p.network,
          format: p.format,
          link: "",
          title: p.network === "youtube" ? yt?.title || "" : "",
          caption: p.network === "youtube" ? (yt?.body ?? p.caption) : p.caption,
          keepCaption: true,
          date: body.date,
          time: body.time,
          mediaUrl: p.mediaUrls[0] || "",
          coverUrl: p.coverUrl || "",
        });
      });
  }, [postId]);

  useEffect(() => {
    if (!formats.includes(d.format as never)) set("format", formats[0] || "image");
  }, [formats, d.format]);

  const complete = async (uploadId: string, parts: number, role: "media" | "cover", conform?: "crop" | "pad") => {
    const r = await postJson<{ url: string; detail: string; conformed?: string }>("/api/staff/social/media", {
      uploadId,
      parts,
      network: d.network,
      format: d.format,
      role,
      ...(conform ? { conform } : {}),
    });
    if (!r.ok) {
      if (r.data.canCropOrPad && !conform) setPending({ uploadId, parts, role, message: r.data.error || "The aspect does not match." });
      else setMediaNote(r.data.error || "Upload failed.");
      return;
    }
    setPending(null);
    if (role === "cover") set("coverUrl", r.data.url);
    else setD((x) => ({ ...x, mediaUrl: r.data.url, galleryPostId: "" }));
    setMediaNote(`${role === "cover" ? "Cover" : "Media"}: ${r.data.detail}${r.data.conformed ? ` (${r.data.conformed})` : ""}`);
  };

  const upload = async (file: File, role: "media" | "cover") => {
    setBusy(role);
    setMediaNote("");
    try {
      const uploadId = crypto.randomUUID().replace(/-/g, "");
      const parts = Math.max(1, Math.ceil(file.size / ROB_MEDIA_PART_BYTES));
      for (let part = 0; part < parts; part++) {
        const res = await fetch(`/api/staff/social/media?uploadId=${uploadId}&part=${part}`, {
          method: "POST",
          headers: { "Content-Type": "application/octet-stream" },
          body: file.slice(part * ROB_MEDIA_PART_BYTES, (part + 1) * ROB_MEDIA_PART_BYTES),
        });
        if (!res.ok) {
          setMediaNote(((await res.json().catch(() => ({}))) as { error?: string }).error || `Upload failed (${res.status}).`);
          return;
        }
      }
      await complete(uploadId, parts, role);
    } finally {
      setBusy("");
    }
  };

  const save = async () => {
    setBusy("save");
    setNotice("");
    try {
      const r = await postJson<{ id: string; warning?: string }>("/api/staff/social", { action: "write", ...d, postId: d.postId || undefined });
      if (!r.ok) return setNotice(r.data.error || "Could not save the draft.");
      setNotice(r.data.warning ? `Saved as a draft. ${r.data.warning}` : "Saved as a draft. Approve it on the Queue.");
      if (!d.postId) setD({ ...EMPTY, network: d.network, format: d.format, link: d.link });
    } finally {
      setBusy("");
    }
  };

  const titleCount = d.title.trim().length;
  const label = "flex flex-col gap-1 text-sm";
  const input = "rounded-lg border border-[#e2ddd3] bg-white px-2 py-1.5";

  return (
    <div className="space-y-3 rounded-xl border border-[#E2E2E2] bg-white p-4" data-rcg-write>
      <p className="font-semibold text-[#1A2744]">{d.postId ? "Fix and edit" : "Write a post"}</p>
      <div className="grid gap-3 md:grid-cols-3">
        <label className={label}>
          Channel
          <select className={input} value={d.network} disabled={Boolean(d.postId)} onChange={(e) => set("network", e.target.value)}>
            {ROB_REFERRAL_CHANNELS.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
          Format
          <select className={input} value={d.format} onChange={(e) => set("format", e.target.value)}>
            {formats.map((f) => (
              <option key={f} value={f}>
                {f === "image" ? "Image" : f === "short" ? "Short" : "Long video"}
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
          Link
          <select className={input} aria-label="Link" value={d.link} onChange={(e) => set("link", e.target.value)}>
            {d.postId ? <option value="">Keep the current link</option> : null}
            {Object.entries(ROB_REFERRAL_ASSETS).map(([id, spec]) => (
              <option key={id} value={id}>
                {spec.label}
              </option>
            ))}
            <option value="site">{LINK_LABEL.site}</option>
            <option value="none">{LINK_LABEL.none}</option>
          </select>
        </label>
      </div>
      {d.link === "micro1-role" ? (
        <label className={label}>
          micro1 role id
          <input className={input} value={d.roleId} onChange={(e) => set("roleId", e.target.value)} />
        </label>
      ) : null}
      {youtube ? (
        <label className={label}>
          YouTube title
          <input className={input} aria-label="YouTube title" value={d.title} onChange={(e) => set("title", e.target.value)} />
          <span className={`text-xs ${titleCount > TITLE_MAX ? "text-red-700" : "text-[#5A6070]"}`} data-title-count>
            {`${titleCount} / ${TITLE_MAX}`}
          </span>
        </label>
      ) : null}
      <label className={label}>
        {youtube ? "Description" : "Post text"}
        <textarea className={`${input} min-h-36`} value={d.caption} onChange={(e) => set("caption", e.target.value)} />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={d.keepCaption} onChange={(e) => set("keepCaption", e.target.checked)} />
        Keep the text exactly as written (the disclosure is still required)
      </label>
      <div className="grid gap-3 md:grid-cols-2">
        <label className={label}>
          Date (Eastern)
          <input className={input} type="date" value={d.date} onChange={(e) => set("date", e.target.value)} />
        </label>
        <label className={label}>
          Time (Eastern)
          <input className={input} type="time" value={d.time} onChange={(e) => set("time", e.target.value)} />
        </label>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <label className={label}>
          {d.format === "image" ? "Image" : "Video"}
          <input type="file" accept={d.format === "image" ? "image/png,image/jpeg" : "video/mp4"} disabled={busy === "media"} onChange={(e) => e.target.files?.[0] && void upload(e.target.files[0], "media")} />
          {d.mediaUrl ? <span className="break-all text-xs text-[#5A6070]">{d.mediaUrl}</span> : null}
        </label>
        {d.format !== "image" ? (
          <label className={label}>
            Cover (optional)
            <input type="file" accept="image/png,image/jpeg" disabled={busy === "cover"} onChange={(e) => e.target.files?.[0] && void upload(e.target.files[0], "cover")} />
            {d.coverUrl ? <span className="break-all text-xs text-[#5A6070]">{d.coverUrl}</span> : null}
          </label>
        ) : null}
      </div>
      {pending ? (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span>{pending.message}</span>
          <Button size="sm" variant="outline" onClick={() => void complete(pending.uploadId, pending.parts, pending.role, "crop")}>
            Crop to fill
          </Button>
          <Button size="sm" variant="outline" onClick={() => void complete(pending.uploadId, pending.parts, pending.role, "pad")}>
            Pad to fit
          </Button>
        </div>
      ) : null}
      <RcgGalleryPicker
        network={d.network}
        format={d.format}
        date={d.date}
        postId={d.postId}
        picked={d.galleryPostId ? d.mediaUrl : ""}
        onPick={(i) => {
          setD((x) => ({ ...x, mediaUrl: i.url, galleryPostId: i.postId }));
          setMediaNote(`From my gallery: ${i.name} (${i.label}). ${i.note}${i.credit ? ` ${i.credit}; the credit line is added to the caption.` : ""}`);
        }}
      />
      {mediaNote ? <p className="text-xs text-[#5A6070]">{mediaNote}</p> : null}
      <SocialDraftChecklist
        draft={rcgDraftForChecks(d)}
        busy={busy === "fix"}
        onFixGaps={async (only) => {
          setBusy("fix");
          try {
            const { next, message } = await rcgFixDraftText(d, only);
            setD(next);
            setNotice(`${message} Not saved: check the text, then save.`);
          } finally {
            setBusy("");
          }
        }}
      />
      <div className="flex gap-2">
        <Button disabled={busy === "save" || (youtube && titleCount > TITLE_MAX)} onClick={() => void save()}>
          {d.postId ? "Save changes (back to draft)" : "Save draft"}
        </Button>
      </div>
      {notice ? <p className="text-sm text-[#1A2744]">{notice}</p> : null}
    </div>
  );
}
