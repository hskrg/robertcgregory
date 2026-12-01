/**
 * PLAT-553: shared public copy for robertcgregory.com. Plain words, no em or en dashes, no bonus
 * amounts, no income or job promises (the Rob Referrals copy rules; see site-copy.test.ts).
 * Lines marked "needs Rob" are neutral defaults posted for approval on the card.
 */

/** Footer line on every page. */
export const SITE_DISCLOSURE =
  'Disclosure: some links on this site are referral links. If you join a platform through one, I may earn a referral bonus. I do not work for these platforms and cannot influence who they accept.'

/** Homepage positioning line (needs Rob). */
export const HOME_POSITIONING =
  'Plain guides to AI data-training and UGC creator project work, and the platforms I use myself. No hype.'

/** The project-work expectation Rob asked every hub to state (Rob, 11/29). */
export const PROJECT_EXPECTATIONS =
  'These are project roles, not long-term jobs. A project can run for weeks or months, hours vary, and work starts and stops. Plan for that.'

/** /ai-jobs checklist (needs Rob). */
export const AI_SCREENING_CHECKLIST: readonly string[] = [
  'Read the whole listing first: the project, the expected hours, and whether it pays hourly or per task.',
  'Set up a quiet room, good light, a working camera and a microphone before any AI or video interview.',
  'Expect a skills check in your field. Review the basics you would explain to a new colleague.',
  'Answer in your own words. Short, specific examples from real work beat long general answers.',
  'Use your real name and documents. Many platforms verify identity before work starts.',
  'Never pay to apply. If anyone asks for a fee or for you to buy equipment, stop.',
  'Once you are in, follow the project guidelines exactly and keep your own log of tasks and hours.',
]

/** /ugc checklist (needs Rob). */
export const UGC_PORTFOLIO_CHECKLIST: readonly string[] = [
  'Shoot three to five short sample clips on your phone, using products you already own.',
  'Show range: a talking-head review, an unboxing, and a screen recording of an app.',
  'Put the clips behind one simple portfolio link you can paste into any application.',
  'Read each brief before you apply: flat fee or pay that starts after views, how many videos a month, and who owns the posting account.',
  'Check for warm-up periods and non-competes in the contract.',
  'Skip crypto and betting campaigns.',
  'Read the contract before you sign, and keep a copy.',
]

/** /about: how platforms get onto this site (needs Rob). */
export const VETTING_RULES: readonly string[] = [
  'I list a platform only after I have joined or applied to it myself.',
  'I link to the platform with my referral link, and the disclosure sits right next to every link.',
  'I do not show pay, payout speed or screening details until I have confirmed them on the platform’s own page, with the source and the date I checked.',
  'I never name a referral bonus amount and never promise income or a role.',
  'I take a platform down when its link stops working or I stop trusting it.',
]
