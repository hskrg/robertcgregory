import { AboutView } from "@/components/site/views/about-view";
import { HUB_PAGES, hubMetadata } from "@/lib/site/pages";

export const metadata = hubMetadata(HUB_PAGES.about);

/** robertcgregory.com/about (PLAT-553): bio, vetting and the referral disclosure. */
export default function AboutPage() {
  return <AboutView />;
}
