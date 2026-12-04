"use client";

/**
 * RCG Nurture sequences desk (PLAT-871 line 8): the shared @hskrg/newsletter-staff desk the other
 * brands use, on /api/staff/newsletter. Every step shows the visible preflight checklist with
 * "Fix the gaps for me" (it fills the form and never saves), run with my rules: first person.
 */
import { NewsletterStaff, type NewsletterPreflightBrand } from "@hskrg/newsletter-staff";

export const RCG_NEWSLETTER_ENDPOINT = "/api/staff/newsletter";
export const RCG_NEWSLETTER_INTRO =
  "Welcome and follow-up emails for people who opted in to hear from me. I write each sequence here, check it, then start it with Save as active. Nothing sends before that.";

export function RcgNewsletterDesk({ preflightBrand }: { preflightBrand?: NewsletterPreflightBrand }) {
  return <NewsletterStaff endpoint={RCG_NEWSLETTER_ENDPOINT} intro={RCG_NEWSLETTER_INTRO} analyticsHref="/staff/analytics" preflightBrand={preflightBrand} />;
}
