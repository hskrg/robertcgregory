/** Help: the shared @hskrg/help-staff guides, linked to the RCG desks that are on. */
import { HelpStaff } from "@hskrg/help-staff";

export function RcgHelpDesk({ links }: { links: Record<string, string> }) {
  return <HelpStaff links={links} />;
}
