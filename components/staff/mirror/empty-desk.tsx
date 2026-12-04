// React in scope so this also renders under the node test runner (classic JSX there).
import React from "react";
import Link from "next/link";
import type { MirrorDesk } from "@/lib/staff/mirror-desks";

/**
 * An honest empty desk (PLAT-871 line 10c): why there is nothing here, what the desk would show,
 * what it would take, and where the nearest real thing is. No fake rows, no "Connecting soon".
 */
export function RcgEmptyDesk({ desk, on }: { desk: MirrorDesk; on: (href: string) => boolean }) {
  const links = desk.meanwhile.filter((m) => on(m.href));
  return (
    <div className="mx-auto max-w-3xl space-y-4 text-[#1a2744]" data-empty-desk={desk.id}>
      <div>
        <h1 className="text-2xl font-bold">{desk.title}</h1>
        <p className="mt-2 text-sm text-[#4a5568]">{desk.elsewhere}</p>
      </div>
      <div role="status" className="rounded-xl border border-l-4 border-[#e2ddd3] border-l-[#b8956a] bg-white p-4 text-sm">
        <p className="font-semibold">Nothing to show, and that is correct</p>
        <p className="mt-1">{desk.empty}</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-[#e2ddd3] bg-white p-4 text-sm">
          <p className="font-semibold">What this desk would show</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[#4a5568]">
            {desk.wouldShow.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-[#e2ddd3] bg-white p-4 text-sm">
          <p className="font-semibold">What it would take</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-[#4a5568]">
            {desk.needs.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ol>
        </div>
      </div>
      {links.length ? (
        <div className="rounded-xl border border-[#e2ddd3] bg-white p-4 text-sm">
          <p className="font-semibold">Where the people I do have are</p>
          <ul className="mt-2 space-y-1">
            {links.map((m) => (
              <li key={m.href}>
                <Link className="font-semibold underline" href={m.href}>
                  {m.label}
                </Link>
                <span className="text-[#4a5568]">: {m.note}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
