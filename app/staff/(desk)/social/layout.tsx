import { socialProductionStatus } from "@hskrg/social";

export const dynamic = "force-dynamic";

/**
 * PLAT-960: the "Social production paused" banner over every RCG Social page. Read on the server
 * (SOCIAL_PRODUCTION_ENABLED is not visible in the browser); nothing shows while production is on.
 */
export default function SocialLayout({ children }: { children: React.ReactNode }) {
  const production = socialProductionStatus();
  return (
    <>
      {production.enabled ? null : (
        <div role="status" className="mb-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900">
          <p className="font-semibold">{production.banner}</p>
          <p className="mt-1">
            Nothing publishes, hands off to Buffer, or generates. Scheduled posts stay scheduled and are not marked failed.
            Approve, Run preflight and Fill are paused. Resume with {production.env}=true (here and on hskrg.com).
          </p>
        </div>
      )}
      {children}
    </>
  );
}
