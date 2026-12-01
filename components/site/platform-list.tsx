import Link from "next/link";
import { CATEGORY_LABEL, CONFIRMED_LABEL, confirmedColumns, type Platform } from "@/lib/site/platforms";
import { PlatformCta } from "./platform-cta";

/**
 * The platforms on /platforms only (PLAT-672: home, /ai-training and /ugc link here instead). One semantic list: each row stacks as a
 * card on phones and lays out as name | details | action on wide screens, so no column is ever
 * squeezed. "Best for" sits on its own labelled line. Pay, payout, screening and badge lines render
 * only once a row has a confirmed value with a source.
 */
export function PlatformList({ platforms, showCategory = false }: { platforms: Platform[]; showCategory?: boolean }) {
  if (!platforms.length) return <p className="bio">No platforms listed here yet.</p>;
  const columns = confirmedColumns(platforms);
  return (
    <ul className="platform-cards">
      {platforms.map((p) => (
        <li key={p.id} className="platform-card">
          <div className="platform-head">
            <h3 id={`platform-${p.id}`}>{p.name}</h3>
            {showCategory ? <p className="platform-category">{CATEGORY_LABEL[p.category]}</p> : null}
          </div>
          <div className="platform-body">
            <p>{p.summary}</p>
            <p className="platform-fit">
              <strong className="fit-label">Best for:</strong> {p.bestFor}
            </p>
            {columns.map((k) =>
              p.confirmed[k] ? (
                <p key={k} className="platform-fact">
                  <strong>{CONFIRMED_LABEL[k]}:</strong> {p.confirmed[k]!.value}{" "}
                  <a href={p.confirmed[k]!.sourceUrl} rel="nofollow">
                    (source, checked {p.confirmed[k]!.checked})
                  </a>
                </p>
              ) : null,
            )}
            {p.reviewSlug ? <Link href={`/blog/${p.reviewSlug}`}>Read the review</Link> : null}
          </div>
          <div className="platform-action">
            <PlatformCta platform={p} />
          </div>
        </li>
      ))}
    </ul>
  );
}
