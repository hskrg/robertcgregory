import Link from "next/link";
import { CATEGORY_LABEL, CONFIRMED_LABEL, confirmedColumns, type Platform } from "@/lib/site/platforms";
import { PlatformCta } from "./platform-cta";

/**
 * Platform cards (stacked on phones) plus a comparison table on wide screens. Pay, payout,
 * screening and badge columns render only once a row has a confirmed value with a source.
 */
export function PlatformList({ platforms, showCategory = false }: { platforms: Platform[]; showCategory?: boolean }) {
  if (!platforms.length) return <p className="bio">No platforms listed here yet.</p>;
  const columns = confirmedColumns(platforms);
  return (
    <>
      <ul className="platform-cards">
        {platforms.map((p) => (
          <li key={p.id} className="platform-card">
            <h3>{p.name}</h3>
            {showCategory ? <p className="platform-category">{CATEGORY_LABEL[p.category]}</p> : null}
            <p>{p.summary}</p>
            <p className="platform-fit">
              <strong>Best for:</strong> {p.bestFor}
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
            <PlatformCta platform={p} />
          </li>
        ))}
      </ul>
      <div className="platform-table-wrap">
        <table className="platform-table">
          <thead>
            <tr>
              <th scope="col">Platform</th>
              {showCategory ? <th scope="col">Category</th> : null}
              <th scope="col">What it is</th>
              {columns.map((k) => (
                <th key={k} scope="col">
                  {CONFIRMED_LABEL[k]}
                </th>
              ))}
              <th scope="col">Link</th>
            </tr>
          </thead>
          <tbody>
            {platforms.map((p) => (
              <tr key={p.id}>
                <th scope="row">{p.name}</th>
                {showCategory ? <td>{CATEGORY_LABEL[p.category]}</td> : null}
                <td>
                  {p.summary}
                  <span className="platform-fit table-fit">Best for: {p.bestFor}</span>
                </td>
                {columns.map((k) => (
                  <td key={k}>{p.confirmed[k]?.value || ""}</td>
                ))}
                <td>
                  <PlatformCta platform={p} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
