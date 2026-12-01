import Link from "next/link";
import { PLATFORM_SPECS, PRODUCT_HANDLING_LABEL, ROLE_TYPE_LABEL } from "@/lib/roles/catalog";
import {
  ROLES_APPLY_LABEL,
  ROLES_CTA_DISCLOSURE,
  ROLES_DISCLOSURE,
  ROLES_EMPTY,
  ROLES_EMPTY_NOTE,
  ROLES_FILTER_RESET,
  ROLES_FILTER_SUBMIT,
  ROLES_FILTERED_EMPTY,
  ROLES_INTRO,
  ROLES_PACING_NOTE,
  ROLES_PAGE,
  UGC_VIEWS_NOTE,
} from "@/lib/roles/copy";
import { filterOptions, filterRoles, type PublicRole, type RoleFilters } from "@/lib/roles/public";
import { HUB_PAGES, type ChromeProps } from "@/lib/site/pages";
import { Card, CardCta, CardList, CardTag } from "../card";
import { Disclosure } from "../disclosure";
import { ProjectNotice } from "../project-notice";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

type Props = { roles: PublicRole[]; filters: RoleFilters } & ChromeProps;

/** PLAT-684: one project, on the shared card. Type, Field and Platform tags; summary; pacing; the Apply CTA with its note. */
function RoleCard({ role }: { role: PublicRole }) {
  return (
    <Card
      headingLevel={2}
      title={role.title}
      titleId={`project-${role.id}`}
      data={{ "data-role": role.id }}
      tags={
        <>
          <CardTag>{ROLE_TYPE_LABEL[role.type]}</CardTag>
          <CardTag>{role.domain}</CardTag>
          <CardTag>{PLATFORM_SPECS[role.platform].label}</CardTag>
        </>
      }
      action={<CardCta href={role.link.href} label={ROLES_APPLY_LABEL} note={ROLES_CTA_DISCLOSURE} external={role.link.external} />}
    >
      <p>{role.summary}</p>
      {role.highlights.length ? (
        <ul className="card-highlights">
          {role.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      ) : null}
      <p className="card-fact card-pacing">{ROLES_PACING_NOTE}</p>
      {role.candidatePay && role.paySourceUrl ? (
        <p className="card-fact">
          <strong>Pay (as listed):</strong> {role.candidatePay}{" "}
          <a href={role.paySourceUrl} rel="nofollow noopener noreferrer" target="_blank">
            (official listing)
          </a>
        </p>
      ) : null}
      {role.type === "ugc" && role.payoutText ? (
        <p className="card-fact">
          <strong>Payout terms (as listed):</strong> {role.payoutText}
        </p>
      ) : null}
      {role.type === "ugc" && role.creatorFeeText ? (
        <p className="card-fact">
          <strong>Platform fee:</strong> {role.creatorFeeText}
        </p>
      ) : null}
      {role.type === "ugc" && role.productHandling ? (
        <p className="card-fact">
          <strong>Product:</strong> {PRODUCT_HANDLING_LABEL[role.productHandling]}
        </p>
      ) : null}
      {role.type === "ugc" ? <p className="card-fact">{UGC_VIEWS_NOTE}</p> : null}
    </Card>
  );
}

/** PLAT-684: where to go when nothing is listed (or nothing matches). */
function EmptyState({ heading, filtered }: { heading: string; filtered: boolean }) {
  return (
    <div className="empty-state" data-empty="projects">
      <h2>{heading}</h2>
      <p className="bio">{ROLES_EMPTY_NOTE}</p>
      <p className="empty-actions">
        {filtered ? (
          <Link className="button" href={ROLES_PAGE.path}>
            {ROLES_FILTER_RESET}
          </Link>
        ) : null}
        <Link className="button button-secondary" href={HUB_PAGES.aiTraining.path}>
          {HUB_PAGES.aiTraining.nav}
        </Link>
        <Link className="button button-secondary" href={HUB_PAGES.ugc.path}>
          {HUB_PAGES.ugc.nav}
        </Link>
        <Link className="button button-secondary" href={HUB_PAGES.stack.path}>
          {HUB_PAGES.stack.nav}
        </Link>
      </p>
    </div>
  );
}

/**
 * robertcgregory.com/find-projects (PLAT-669, was /roles): approved referral roles, filterable by
 * type, field, platform and keyword. PLAT-684: one disclosure block at the top (the footer only
 * links to the full rule), the shared notice, a labelled filter bar, shared project cards and an
 * empty state with a reset and the hub links. The Platform and Field filters list only values with a
 * live approved role (PLAT-675); with no live role there is no filter form. Roles appear only after
 * Staff approval.
 */
export function FindProjectsView({ roles, filters, blogLive = false }: Props) {
  const shown = filterRoles(roles, filters);
  const filtered = Boolean(filters.type || filters.platform || filters.domain || filters.q);
  const opts = filterOptions(roles);
  return (
    <div className="shell shell-wide">
      <SiteHeader blogLive={blogLive} />
      <main>
        <h1 className="hero-title">{ROLES_PAGE.h1}</h1>
        <p className="lede">{ROLES_INTRO}</p>
        <Disclosure kind="page" text={ROLES_DISCLOSURE} />
        <ProjectNotice />

        {roles.length ? (
          <form className="role-filters" method="get" action={ROLES_PAGE.path} role="search" aria-label="Filter projects">
            <div className="filter-field">
              <label htmlFor="filter-type">Type</label>
              <select id="filter-type" name="type" defaultValue={filters.type || ""}>
                <option value="">All types</option>
                {opts.types.map((t) => (
                  <option key={t} value={t}>
                    {ROLE_TYPE_LABEL[t]}
                  </option>
                ))}
              </select>
            </div>
            <div className="filter-field">
              <label htmlFor="filter-domain">Field</label>
              <select id="filter-domain" name="domain" defaultValue={filters.domain || ""}>
                <option value="">All fields</option>
                {opts.domains.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="filter-field">
              <label htmlFor="filter-platform">Platform</label>
              <select id="filter-platform" name="platform" defaultValue={filters.platform || ""}>
                <option value="">All platforms</option>
                {opts.platforms.map((p) => (
                  <option key={p} value={p}>
                    {PLATFORM_SPECS[p].label}
                  </option>
                ))}
              </select>
            </div>
            <div className="filter-field filter-keyword">
              <label htmlFor="filter-q">Keyword</label>
              <input id="filter-q" type="search" name="q" defaultValue={filters.q} maxLength={80} placeholder="For example, Python" />
            </div>
            <div className="filter-actions">
              <button className="button" type="submit">
                {ROLES_FILTER_SUBMIT}
              </button>
              {filtered ? (
                <Link className="filter-reset" href={ROLES_PAGE.path}>
                  {ROLES_FILTER_RESET}
                </Link>
              ) : null}
            </div>
          </form>
        ) : null}

        <section className="hub-section" aria-label="Projects">
          {shown.length ? (
            <>
              <p className="filter-status" role="status">
                Showing {shown.length} {shown.length === 1 ? "project" : "projects"}.
              </p>
              <CardList className="role-cards">
                {shown.map((r) => (
                  <RoleCard key={r.id} role={r} />
                ))}
              </CardList>
            </>
          ) : (
            <EmptyState heading={filtered && roles.length ? ROLES_FILTERED_EMPTY : ROLES_EMPTY} filtered={filtered} />
          )}
        </section>
      </main>
      <SiteFooter blogLive={blogLive} />
    </div>
  );
}
