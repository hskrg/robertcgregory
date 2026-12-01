import { GO_LINKS, goPath } from "@/lib/site/go-links";
import type { Platform } from "@/lib/site/platforms";
import { CardCta, CardPending } from "./card";

export { PENDING_LINK_BADGE } from "./card";

/**
 * The CTA for one platform: a /go referral link with rel="sponsored nofollow" and the one short note
 * right under it (PLAT-683). A platform with no saved link gets a status badge, never a guessed URL.
 */
export function PlatformCta({ platform }: { platform: Platform }) {
  if (!platform.goSlug) return <CardPending />;
  const link = GO_LINKS[platform.goSlug];
  return <CardCta href={goPath(platform.goSlug)} label={link.label} note={link.disclosure} />;
}
