/**
 * RCG Social inbox (PLAT-871 line 10). Business Rocket's Inbox lists the comments its own Meta
 * sign-in pulls from its Facebook Page, and replies to them. RCG has no comment reader: Facebook,
 * Instagram and TikTok send through Buffer (which carries no comments), and my LinkedIn and
 * YouTube connections on hskrg.com publish (YouTube can also read my channel); neither reads or answers comments.
 *
 * So this is the shared Inbox screen with an honest empty state: no thread is ever made up, and
 * there is no Sync or Reply button until something real is behind it.
 */
import type { SocialInboxData } from '@hskrg/social-staff'

export const RCG_INBOX_NEEDS: readonly string[] = [
  'YouTube: a job that reads the comments on my videos. Replying from here also needs the comments permission on my hskrg.com connection (a new Google consent).',
  'LinkedIn: reading comments on a personal profile needs a permission LinkedIn gives only to apps it has reviewed.',
  'Facebook and Instagram: Buffer does not pass comments on. Reading them needs a direct Meta sign-in for my Page, the way Business Rocket has.',
]

export const RCG_INBOX_EMPTY_NOTE = [
  'No comments are collected for my accounts yet, so there is nothing to show here.',
  'When it is connected, this page lists comments on my posts from each channel and lets me reply from one place.',
  'What it needs:',
  ...RCG_INBOX_NEEDS.map((n) => `- ${n}`),
  'Until then I read and answer comments in each app.',
].join('\n')

/** Always empty today, and it says why. `collecting: false` lets a caller tell "none yet" from "not collected". */
export function rcgInbox(): SocialInboxData & { collecting: false; needs: readonly string[] } {
  return { threads: [], emptyNote: RCG_INBOX_EMPTY_NOTE, collecting: false, needs: RCG_INBOX_NEEDS }
}
