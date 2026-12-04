import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { rcgHealth, rcgSettingsChecks, rcgTableChecks, type Probe } from "@/lib/site/health";
import { rcgQuery } from "@/lib/staff/data/db";

export const dynamic = "force-dynamic";

const PROBE_TEXT: Record<Probe, string> = { ok: "OK", skipped: "Not checked (no database)", error: "Failing" };

/**
 * PLAT-649: RCG Health, the shared Admin > Health desk. Live table checks (the same ones
 * /api/health reports to monitors) and the settings this deploy needs. Values are never shown.
 */
export default async function HealthPage() {
  const [h, tables] = await Promise.all([rcgHealth(rcgQuery()), rcgTableChecks(rcgQuery(), process.env)]);
  const settings = rcgSettingsChecks(process.env);
  const probes: [string, Probe][] = [
    ["Social desk (rcg.social_posts)", h.socialDesk],
    ["Blog (staff_referral_blog_posts)", h.blog],
    ["Roles (staff_referral_roles)", h.roles],
  ];
  return (
    <DeskFrame deskId="admin" label="Health" connecting={false}>
      <h1>Health</h1>
      <p>
        {h.ok ? "Everything I check is working." : "Something is failing. The rows marked Failing say what."} Checked{" "}
        {new Date(h.at).toUTCString()} in {h.ms} ms.
      </p>
      <h2>Data</h2>
      <ul data-health="probes">
        {probes.map(([label, p]) => (
          <li key={label} data-ok={p !== "error"}>
            <strong>{label}:</strong> {PROBE_TEXT[p]}
          </li>
        ))}
        {tables.map((c) => (
          <li key={c.id} data-ok={c.ok}>
            <strong>
              {c.ok ? "OK" : "Missing"}: {c.label}.
            </strong>{" "}
            {c.detail}
          </li>
        ))}
      </ul>
      <p>
        Anything failing here also shows on <a href="/staff/notifications">Notifications</a>.
      </p>
      <h2>Settings</h2>
      <ul data-health="settings">
        {settings.map((c) => (
          <li key={c.id} data-ok={c.ok}>
            <strong>
              {c.ok ? "OK" : "Missing"}: {c.label}.
            </strong>{" "}
            {c.detail}
          </li>
        ))}
      </ul>
      <h2>Public checks</h2>
      <p>
        Monitors read <a href="/api/health">/api/health</a>. Search and AI crawlers read <a href="/robots.txt">/robots.txt</a>,{" "}
        <a href="/sitemap.xml">/sitemap.xml</a> and <a href="/llms.txt">/llms.txt</a>.
      </p>
    </DeskFrame>
  );
}
