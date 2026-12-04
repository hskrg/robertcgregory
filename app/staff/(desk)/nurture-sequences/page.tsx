import { DeskFrame } from "@/components/staff/desks/desk-frame";
import { RcgNewsletterDesk } from "@/components/staff/desks/newsletter-desk";
import { rcgQuery } from "@/lib/staff/data/db";
import { newsletterMailReadiness } from "@/lib/staff/newsletter/mail";
import { rcgNewsletterChecklistBrand, rcgNewsletterRules } from "@/lib/staff/newsletter/rules";
import { newsletterReadiness } from "@/lib/staff/newsletter/store";

export const metadata = { title: "Nurture sequences" };
export const dynamic = "force-dynamic";

const panel = "rounded-xl border border-l-4 border-[#e2ddd3] border-l-[#b8956a] bg-white p-4 text-sm text-[#1a2744]";

/**
 * Nurture sequences (PLAT-871 line 8), the Business Rocket desk on RCG's own tables. Before the
 * tables exist the page says what is missing; before mail is set up the desk works as drafts and
 * says which settings sending still needs. Nothing sends until I start a sequence.
 */
export default async function NurtureSequencesPage() {
  const q = rcgQuery();
  const [ready, rules] = await Promise.all([newsletterReadiness(q), rcgNewsletterRules(q)]);
  const mail = newsletterMailReadiness(process.env);
  return (
    <DeskFrame deskId="newsletter" label="Nurture sequences" connecting={false}>
      {!ready.ready ? (
        <div role="status" data-newsletter-missing className={panel}>
          <h1 className="text-2xl font-bold">Nurture sequences</h1>
          <p className="mt-2 font-semibold">This desk is not set up yet</p>
          <p className="mt-1 text-[#4a5568]">Welcome and follow-up emails for people who opted in to hear from me. I can write and start sequences here once this is done:</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {ready.missing.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="space-y-4">
          {!mail.ready ? (
            <div role="status" data-newsletter-mail-missing className={panel}>
              <p className="font-semibold">I can write and save drafts. Sending is not set up yet</p>
              <p className="mt-1 text-[#4a5568]">Save as active stays off until each of these is done:</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {mail.missing.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <RcgNewsletterDesk preflightBrand={rcgNewsletterChecklistBrand(rules)} />
        </div>
      )}
    </DeskFrame>
  );
}
