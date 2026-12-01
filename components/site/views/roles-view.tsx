import {
  PLATFORM_SPECS,
  PRODUCT_HANDLING_LABEL,
  ROLE_DOMAINS,
  ROLE_PLATFORMS,
  ROLE_TYPE_LABEL,
  ROLE_TYPES,
} from "@/lib/roles/catalog";
import {
  ROLES_APPLY_LABEL,
  ROLES_CTA_DISCLOSURE,
  ROLES_DISCLOSURE,
  ROLES_EMPTY,
  ROLES_EXPECTATIONS,
  ROLES_INTRO,
  ROLES_PAGE,
  UGC_VIEWS_NOTE,
} from "@/lib/roles/copy";
import { filterRoles, type PublicRole, type RoleFilters } from "@/lib/roles/public";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";

type Props = { roles: PublicRole[]; filters: RoleFilters };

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
      <p className="cta-disclosure">{ROLES_CTA_DISCLOSURE}</p>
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

/** robertcgregory.com/roles: approved referral roles, filterable by type, field, platform and keyword. */
export function RolesView({ roles, filters }: Props) {
  const shown = filterRoles(roles, filters);
  const filtered = Boolean(filters.type || filters.platform || filters.domain || filters.q);
  return (
    <div className="shell shell-wide">
      <SiteHeader />
      <main>
        <h1 className="hero-title">{ROLES_PAGE.h1}</h1>
        <p className="lede">{ROLES_INTRO}</p>
        <p className="expectation roles-disclosure">{ROLES_DISCLOSURE}</p>

        <form className="role-filters" method="get" action={ROLES_PAGE.path} role="search" aria-label="Filter roles">
          <label>
            Type
            <select name="type" defaultValue={filters.type || ""}>
              <option value="">All</option>
              {ROLE_TYPES.map((t) => (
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
              {ROLE_DOMAINS.map((d) => (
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
              {ROLE_PLATFORMS.map((p) => (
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
            Show roles
          </button>
        </form>

        <section className="hub-section" aria-label="Roles">
          {shown.length ? (
            <ul className="platform-cards role-cards">
              {shown.map((r) => (
                <RoleCard key={r.id} role={r} />
              ))}
            </ul>
          ) : (
            <p className="bio">{filtered && roles.length ? "No roles match those filters." : ROLES_EMPTY}</p>
          )}
          <p className="expectation">{ROLES_EXPECTATIONS}</p>
        </section>

        <p className="roles-disclosure">{ROLES_DISCLOSURE}</p>
      </main>
      <SiteFooter />
    </div>
  );
}
