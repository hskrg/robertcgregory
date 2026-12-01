/**
 * PLAT-553: shared public copy for robertcgregory.com. Plain words, no em or en dashes, no bonus
 * amounts, no income or job promises (the Rob Referrals copy rules; see site-copy.test.ts).
 * Lines marked "needs Rob" are neutral defaults posted for approval on the card.
 */

/** Footer line on every page. */
export const SITE_DISCLOSURE =
  'Disclosure: some links on this site are referral links. If you join a platform through one, I may earn a referral bonus. I do not work for these platforms and cannot influence who they accept.'

/**
 * PLAT-683: the one short note next to every referral link (platform cards, Apply buttons, links in
 * posts). Same words everywhere; the full rule is on /about#disclosure.
 */
export const REFERRAL_LINK_NOTE = 'Referral link. I may earn a bonus if you join.'

/** PLAT-683: a platform with no saved referral link yet (Mercor). Fits inside the card. */
export const PENDING_LINK_NOTE = 'I will add my referral link here once it is ready.'

/** Homepage positioning line (needs Rob). */
export const HOME_POSITIONING =
  'Plain guides to AI data-training and UGC creator project work, and the platforms I use myself. No hype.'

/** Short disclosure under the homepage hero (PLAT-673). The full rule is on /about#disclosure. */
export const SHORT_DISCLOSURE = 'Some links on this site are referral links, and I may earn a referral bonus if you join through one.'

/**
 * The project-work expectation Rob asked every hub to state (Rob, 11/29). PLAT-674: one line, shown
 * by the one <ProjectNotice /> component on /ai-training, /ugc-work and /find-projects.
 */
export const PROJECT_EXPECTATIONS =
  'These are project roles, not long-term jobs. A project can run for weeks or months, hours vary, and work can start and stop. Read the full listing on the platform before you apply.'

/** A checklist step: a short bold takeaway, then the detail (PLAT-647: scannable lead-ins). */
export type ChecklistItem = { lead: string; detail: string }

/** /ai-training checklist (needs Rob). */
export const AI_SCREENING_CHECKLIST: readonly ChecklistItem[] = [
  { lead: 'Read the whole listing first', detail: 'the project, the expected hours, and whether it pays hourly or per task.' },
  { lead: 'Set up your space', detail: 'a quiet room, good light, a working camera and a microphone before any AI or video interview.' },
  { lead: 'Expect a skills check', detail: 'it will be in your field. Review the basics you would explain to a new colleague.' },
  { lead: 'Answer in your own words', detail: 'short, specific examples from real work beat long general answers.' },
  { lead: 'Use your real name and documents', detail: 'many platforms verify identity before work starts.' },
  { lead: 'Never pay to apply', detail: 'if anyone asks for a fee or for you to buy equipment, stop.' },
  { lead: 'Follow the guidelines exactly', detail: 'once you are in, stick to the project guidelines and keep your own log of tasks and hours.' },
]

/** /ugc-work checklist (needs Rob). */
export const UGC_PORTFOLIO_CHECKLIST: readonly ChecklistItem[] = [
  { lead: 'Shoot three to five sample clips', detail: 'short ones on your phone, using products you already own.' },
  { lead: 'Show range', detail: 'a talking-head review, an unboxing, and a screen recording of an app.' },
  { lead: 'Keep one portfolio link', detail: 'put the clips behind one simple link you can paste into any application.' },
  { lead: 'Read each brief before you apply', detail: 'flat fee or pay that starts after views, how many videos a month, and who owns the posting account.' },
  { lead: 'Check the contract terms', detail: 'look for warm-up periods and non-competes.' },
  { lead: 'Skip risky campaigns', detail: 'I pass on crypto and betting campaigns.' },
  { lead: 'Keep a copy', detail: 'read the contract before you sign, and save a copy for yourself.' },
]

/** /about: how platforms get onto this site (needs Rob). */
export const VETTING_RULES: readonly string[] = [
  'I list a platform only after I have joined or applied to it myself.',
  'I link to the platform with my referral link, and the disclosure sits right next to every link.',
  'I do not show pay, payout speed or screening details until I have confirmed them on the platform’s own page, with the source and the date I checked.',
  'I never name a referral bonus amount and never promise income or a role.',
  'I take a platform down when its link stops working or I stop trusting it.',
]
