"use client";

/**
 * Brand kit (PLAT-554): the shared @hskrg/brand-kit Staff screen on the RCG adapter, locked to
 * workspace rob-referrals. The writer (PLAT-871 line 10b: follow-up questions, then the kit, in the
 * first person), hand entry (Save draft, no AI), Fields with the preflight checklist and Fix the
 * gaps, presets and Approve come from BrandKitStaff. When the writer is off the desk says what is missing. Below it, logo and brand file uploads for the open kit (R2, same path as Social).
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import type { BrandKit } from "@hskrg/brand-kit";
import { BrandKitStaff } from "@hskrg/brand-kit/staff";
import { ui } from "@hskrg/social-staff";
import { brandWriterState, rcgBrandKitApi, removeBrandAsset, uploadBrandAsset } from "@/lib/staff/brand-adapter";
import type { RcgBrandAsset } from "@/lib/staff/brand-api";

const INTRO =
  "The rob-referrals kit. Once approved it is the voice and customer source for Social, Blog and Outbound; until then Fill keeps the referrals and UGC kits.";

function assetsOf(kit: BrandKit | null): RcgBrandAsset[] {
  const list = (kit?.inputs as { assets?: unknown } | undefined)?.assets;
  return Array.isArray(list) ? (list as RcgBrandAsset[]) : [];
}

export function RcgBrandDesk() {
  const api = useMemo(() => rcgBrandKitApi(), []);
  const [kitId, setKitId] = useState<string | null>(null);
  const [kit, setKit] = useState<BrandKit | null>(null);
  // Remount the shared screen after an upload so Fields shows the new logo URL.
  const [round, setRound] = useState(0);
  const [writer, setWriter] = useState<{ ready: boolean; missing: string[] } | null>(null);

  useEffect(() => {
    brandWriterState()
      .then(setWriter)
      .catch(() => setWriter(null));
  }, []);

  const reload = useCallback(async (id: string | null) => {
    if (!id || id === "new") return setKit(null);
    try {
      setKit((await api.list()).find((k) => k.id === id) || null);
    } catch {
      setKit(null);
    }
  }, [api]);

  useEffect(() => {
    void reload(kitId);
  }, [kitId, reload]);

  return (
    <div className="space-y-4" data-rcg-brand-kit="rob-referrals">
      {writer && !writer.ready ? (
        <div role="status" data-brand-writer-missing className="rounded-xl border border-l-4 border-[#e2ddd3] border-l-[#b8956a] bg-white p-4 text-sm text-[#1a2744]">
          <p className="font-semibold">The writer is not on yet</p>
          <p className="mt-1 text-[#4a5568]">
            When it is, Generate asks me three questions and writes the whole kit in my own voice (first person), for me to edit and approve. Until then I build the kit by hand: Save draft (no AI), then Fields. It needs
            this first:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {writer.missing.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      ) : null}
      <BrandKitStaff key={round} api={api} intro={INTRO} initialKitId={kitId ?? undefined} onKitChange={setKitId} />
      {kit ? (
        <BrandUploads
          kit={kit}
          onSaved={(next) => {
            setKit(next);
            setRound((n) => n + 1);
          }}
        />
      ) : (
        <p className={`text-sm ${ui.muted}`}>Open or save a kit to upload its logo and brand files.</p>
      )}
    </div>
  );
}

function BrandUploads({ kit, onSaved }: { kit: BrandKit; onSaved: (kit: BrandKit) => void }) {
  const [label, setLabel] = useState("");
  const [useAsLogo, setUseAsLogo] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const assets = assetsOf(kit);
  const logoUrl = kit.outputJson?.generation?.logoUrl || "";

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setNote(null);
    setError(null);
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };

  const upload = (file: File) =>
    run(async () => {
      const out = await uploadBrandAsset(kit.id, file, { label, useAsLogo });
      setLabel("");
      setUseAsLogo(false);
      setNote(out.warning || (useAsLogo ? "Uploaded and set as the kit logo." : "Uploaded to the kit."));
      onSaved(out.kit);
    });

  return (
    <section className={`${ui.card} space-y-3`} data-testid="rcg-brand-uploads">
      <h3 className={`text-sm font-semibold ${ui.ink}`}>Logo and brand files ({kit.title})</h3>
      <p className={`text-sm ${ui.muted}`}>PNG or JPG images, or MP4 clips. Files are stored for RCG and listed on this kit.</p>
      <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto] sm:items-end">
        <label className={ui.label}>
          <span>Label</span>
          <input className={ui.input} value={label} placeholder="Primary logo, headshot, banner…" onChange={(e) => setLabel(e.target.value)} />
        </label>
        <label className="flex items-center gap-1 text-sm">
          <input type="checkbox" checked={useAsLogo} onChange={(e) => setUseAsLogo(e.target.checked)} />
          Use as the kit logo
        </label>
        <label className={ui.primary}>
          {busy ? "Uploading…" : "Upload file"}
          <input
            type="file"
            className="sr-only"
            accept="image/png,image/jpeg,video/mp4"
            disabled={busy}
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (f) void upload(f);
            }}
          />
        </label>
      </div>
      {assets.length ? (
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {assets.map((a) => (
            <li key={a.url} className="flex items-center gap-3 rounded-lg border border-[var(--social-line,#e5e7eb)] p-2">
              {a.kind === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={a.url} alt={a.label} className="h-14 w-14 rounded border bg-white object-contain" />
              ) : (
                <span className={`flex h-14 w-14 items-center justify-center rounded border text-xs ${ui.muted}`}>MP4</span>
              )}
              <div className="min-w-0 flex-1 text-sm">
                <a className={`block truncate font-medium underline ${ui.ink}`} href={a.url} target="_blank" rel="noreferrer">
                  {a.label}
                </a>
                <span className={`block text-xs ${ui.muted}`}>
                  {a.detail}
                  {a.url === logoUrl ? " · kit logo" : ""}
                </span>
              </div>
              <button
                type="button"
                className={ui.secondary}
                disabled={busy}
                onClick={() => void run(async () => onSaved(await removeBrandAsset(kit.id, a.url)))}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className={`text-sm ${ui.muted}`}>No files on this kit yet.</p>
      )}
      {note ? <p className={ui.notice}>{note}</p> : null}
      {error ? <p className={ui.error}>{error}</p> : null}
    </section>
  );
}
