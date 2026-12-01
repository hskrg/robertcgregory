import { GO_LINKS, goPath } from "@/lib/site/go-links";
import type { Platform } from "@/lib/site/platforms";
import { Disclosure } from "./disclosure";

/** Shown on a platform with no saved referral link yet (PLAT-647: a clear status, not a dead end). */
export const PENDING_LINK_BADGE = "Referral link coming soon";

/**
 * The CTA for one platform: a /go referral link with rel="sponsored nofollow" and one short
 * disclosure line right under it. A platform with no saved link gets a status badge, never a
 * guessed URL.
 */
export function PlatformCta({ platform }: { platform: Platform }) {
  if (!platform.goSlug) {
    return (
      <div className="cta">
        <p className="cta-pending">
          <span className="status-badge">{PENDING_LINK_BADGE}</span>
        </p>
        <p className="cta-disclosure">I will add it here once my new link is ready.</p>
      </div>
    );
  }
  const link = GO_LINKS[platform.goSlug];
  return (
    <div className="cta">
      <a className="button" href={goPath(platform.goSlug)} rel="sponsored nofollow">
        {link.label}
      </a>
      <Disclosure kind="link" text={link.disclosure} />
    </div>
  );
}
