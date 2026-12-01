import Link from "next/link";
import { CATEGORY_LABEL, CONFIRMED_LABEL, confirmedColumns, type Platform } from "@/lib/site/platforms";
import { Card, CardList, CardTag } from "./card";
import { PlatformCta } from "./platform-cta";

/**
 * The platforms on /platforms only (PLAT-672: home, /ai-training and /ugc-work link here instead),
 * rendered with the one shared <Card /> (PLAT-683). "Best for" sits on its own labelled line. Pay,
 * payout, screening and badge lines render only once a row has a confirmed value with a source.
 */
export function PlatformList({ platforms, showCategory = false }: { platforms: Platform[]; showCategory?: boolean }) {
  if (!platforms.length) return <p className="bio">No platforms listed here yet.</p>;
  const columns = confirmedColumns(platforms);
  return (
    <CardList className="platform-cards">
      {platforms.map((p) => (
        <Card
          key={p.id}
          title={p.name}
          titleId={`platform-${p.id}`}
          tags={showCategory ? <CardTag>{CATEGORY_LABEL[p.category]}</CardTag> : undefined}
          data={{ "data-platform": p.id }}
          action={<PlatformCta platform={p} />}
        >
          <p>{p.summary}</p>
          <p className="card-fit">
            <strong className="fit-label">Best for:</strong> {p.bestFor}
          </p>
          {columns.map((k) =>
            p.confirmed[k] ? (
              <p key={k} className="card-fact">
                <strong>{CONFIRMED_LABEL[k]}:</strong> {p.confirmed[k]!.value}{" "}
                <a href={p.confirmed[k]!.sourceUrl} rel="nofollow">
                  (source, checked {p.confirmed[k]!.checked})
                </a>
              </p>
            ) : null,
          )}
          {p.reviewSlug ? <Link href={`/blog/${p.reviewSlug}`}>Read the review</Link> : null}
        </Card>
      ))}
    </CardList>
  );
}
