import { PLATFORM_SPECS, PRODUCT_HANDLING_LABEL, ROLE_TYPE_LABEL } from "@/lib/roles/catalog";
import {
  ROLES_APPLY_LABEL,
  ROLES_CTA_DISCLOSURE,
  ROLES_DISCLOSURE,
  ROLES_EMPTY,
  ROLES_EMPTY_NOTE,
  ROLES_FILTERED_EMPTY,
  ROLES_INTRO,
  ROLES_PAGE,
  UGC_VIEWS_NOTE,
} from "@/lib/roles/copy";
import { filterOptions, filterRoles, type PublicRole, type RoleFilters } from "@/lib/roles/public";
import type { ChromeProps } from "@/lib/site/pages";
import { Disclosure } from "../disclosure";
import { ProjectNotice } from "../project-notice";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

type Props = { roles: PublicRole[]; filters: RoleFilters } & ChromeProps;

/** The Apply button. Always rel="sponsored nofollow", with the disclosure right under it. */
function RoleCta({ role }: { role: PublicRole }) {
  const external = role.link.external;
  return (
    <div className="cta">
      <a
        className="button"
        href={role.link.href}
        rel={external ? "sponsored nofollow noopener noreferrer" : "sponsored nofollow"}
        {...(external ? { target: "_blank" } : {})}
      >
        {ROLES_APPLY_LABEL}
      </a>
      <Disclosure kind="link" text={ROLES_CTA_DISCLOSURE} />
    </div>
  );
}

function RoleCard({ role }: { role: PublicRole }) {
  return (
    <li className="platform-card role-card" data-role={role.id}>
      <p className="role-badges">
        <span className="role-badge">{PLATFORM_SPECS[role.platform].label}</span>
        <span className="role-badge">{role.domain}</span>
        <span className="role-badge">{ROLE_TYPE_LABEL[role.type]}</span>
      </p>
      <h2>{role.title}</h2>
      <p>{role.summary}</p>
      {role.highlights.length ? (
        <ul className="role-highlights">
          {role.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      ) : null}
      {role.candidatePay && role.paySourceUrl ? (
        <p className="platform-fact">
          <strong>Pay (as listed):</strong> {role.candidatePay}{" "}
          <a href={role.paySourceUrl} rel="nofollow noopener noreferrer" target="_blank">
            (official listing)
          </a>
        </p>
      ) : null}
      {role.type === "ugc" && role.payoutText ? (
        <p className="platform-fact">
          <strong>Payout terms (as listed):</strong> {role.payoutText}
        </p>
      ) : null}
      {role.type === "ugc" && role.creatorFeeText ? (
        <p className="platform-fact">
          <strong>Platform fee:</strong> {role.creatorFeeText}
        </p>
      ) : null}
      {role.type === "ugc" && role.productHandling ? (
        <p className="platform-fact">
          <strong>Product:</strong> {PRODUCT_HANDLING_LABEL[role.productHandling]}
        </p>
      ) : null}
      {role.type === "ugc" ? <p className="platform-fact">{UGC_VIEWS_NOTE}</p> : null}
      <RoleCta role={role} />
    </li>
  );
}

/**
 * robertcgregory.com/find-projects (PLAT-669, was /roles): approved referral roles, filterable by
 * type, field, platform and keyword. The long disclosure shows once, at the top. The Platform and
 * Field filters list only values that have a live approved role (PLAT-675), and with no live role
 * there is no filter form at all, just the empty state. Roles appear only after Staff approval.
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
            <label>
              Type
              <select name="type" defaultValue={filters.type || ""}>
                <option value="">All</option>
                {opts.types.map((t) => (
                  <option key={t} value={t}>
                    {ROLE_TYPE_LABEL[t]}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Field
              <select name="domain" defaultValue={filters.domain || ""}>
                <option value="">All</option>
                {opts.domains.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Platform
              <select name="platform" defaultValue={filters.platform || ""}>
                <option value="">All</option>
                {opts.platforms.map((p) => (
                  <option key={p} value={p}>
                    {PLATFORM_SPECS[p].label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Keyword
              <input type="search" name="q" defaultValue={filters.q} maxLength={80} />
            </label>
            <button className="button" type="submit">
              Show projects
            </button>
          </form>
        ) : null}

        <section className="hub-section" aria-label="Projects">
          {shown.length ? (
            <ul className="platform-cards role-cards">
              {shown.map((r) => (
                <RoleCard key={r.id} role={r} />
              ))}
            </ul>
          ) : filtered && roles.length ? (
            <p className="bio">{ROLES_FILTERED_EMPTY}</p>
          ) : (
            <div className="empty-state">
              <h2>{ROLES_EMPTY}</h2>
              <p className="bio">{ROLES_EMPTY_NOTE}</p>
            </div>
          )}
        </section>
      </main>
      <SiteFooter blogLive={blogLive} />
    </div>
  );
}
