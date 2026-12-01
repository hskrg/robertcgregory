import type { ReactNode } from "react";
import { PENDING_LINK_NOTE, REFERRAL_LINK_NOTE } from "@/lib/site/copy";
import { Disclosure } from "./disclosure";

/**
 * PLAT-683: the one card on robertcgregory.com. Platform rows (/platforms) and project cards
 * (/find-projects) both render through it, so spacing, wrapping and the CTA column are fixed in one
 * place. Each card is its own CSS container: narrow cards (phones, 200% zoom, two-up grids) stack
 * head, body and action; a wide card lays them out as head | body | action, with an action column
 * that never drops below 14rem, so a button and its note always fit inside the card.
 */
export function Card({
  tags,
  title,
  titleId,
  headingLevel = 3,
  children,
  action,
  data,
}: {
  /** Small labels above (or beside) the title. */
  tags?: ReactNode;
  title: ReactNode;
  titleId?: string;
  headingLevel?: 2 | 3;
  /** The card body: summary, facts, notes. */
  children?: ReactNode;
  /** The CTA column: a <CardCta /> or <CardPending />. */
  action?: ReactNode;
  /** data-* attributes, for tests and analytics. */
  data?: Record<`data-${string}`, string>;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <li className="card" {...data}>
      <div className="card-inner">
        <div className="card-head">
          {tags ? <p className="card-tags">{tags}</p> : null}
          <Heading className="card-title" id={titleId}>
            {title}
          </Heading>
        </div>
        <div className="card-body">{children}</div>
        {action ? <div className="card-action">{action}</div> : null}
      </div>
    </li>
  );
}

/** A list of cards. */
export function CardList({ children, label, className }: { children: ReactNode; label?: string; className?: string }) {
  return (
    <ul className={className ? `card-list ${className}` : "card-list"} aria-label={label}>
      {children}
    </ul>
  );
}

export function CardTag({ children }: { children: ReactNode }) {
  return <span className="card-tag">{children}</span>;
}

/**
 * A referral CTA: the button, then the one short note right under it (PLAT-683: same words on every
 * card). Always rel="sponsored nofollow"; an external link opens in a new tab with noopener.
 */
export function CardCta({ href, label, note = REFERRAL_LINK_NOTE, external = false }: { href: string; label: string; note?: string; external?: boolean }) {
  return (
    <div className="cta">
      <a
        className="button"
        href={href}
        rel={external ? "sponsored nofollow noopener noreferrer" : "sponsored nofollow"}
        {...(external ? { target: "_blank" } : {})}
      >
        {label}
        {external ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
      </a>
      <Disclosure kind="link" text={note} />
    </div>
  );
}

/** Shown on a platform with no saved referral link yet (PLAT-647: a clear status, not a dead end). */
export const PENDING_LINK_BADGE = "Referral link coming soon";

export function CardPending() {
  return (
    <div className="cta">
      <p className="cta-pending">
        <span className="status-badge">{PENDING_LINK_BADGE}</span>
      </p>
      <p className="cta-pending-note">{PENDING_LINK_NOTE}</p>
    </div>
  );
}
