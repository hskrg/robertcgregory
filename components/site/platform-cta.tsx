import { GO_LINKS, goPath } from "@/lib/site/go-links";
import type { Platform } from "@/lib/site/platforms";

/**
 * The CTA for one platform: a /go referral link with rel="sponsored nofollow" and its disclosure
 * right next to it. A platform with no saved link gets a plain note, never a guessed URL.
 */
export function PlatformCta({ platform }: { platform: Platform }) {
  if (!platform.goSlug) return <p className="cta-pending">Link coming soon.</p>;
  const link = GO_LINKS[platform.goSlug];
  return (
    <div className="cta">
      <a className="button" href={goPath(platform.goSlug)} rel="sponsored nofollow">
        {link.label}
      </a>
      <p className="cta-disclosure">{link.disclosure}</p>
    </div>
  );
}
