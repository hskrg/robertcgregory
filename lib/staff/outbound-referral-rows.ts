/**
 * The referral email rules as checklist rows (PLAT-871), so the step shows red or green for the
 * rules Approve enforces on top of the shared copy checklist: a body, a subject where one is
 * needed, and the referral copy rules with the disclosure as it is sent.
 *
 * Browser-safe (the @hskrg/rcg index only). It must agree with robDraftProblems in
 * @hskrg/rcg/server, which Approve runs; outbound-writer.test.ts pins the two together.
 */
import { referralCopyProblems, subjectIsAllowed, withReferralDisclosure } from '@hskrg/rcg'

/** {{anything}}: a merge tag. My referral emails go out exactly as written; the sending job fills none. */
const MERGE_TAG = /\{\{[^{}]*\}\}/g

/** The merge tags left in a step. Any one of them would be sent as literal text. */
export function unfilledTags(draft: { subject: string; body: string }): string[] {
  return [...new Set(`${draft.subject}\n${draft.body}`.match(MERGE_TAG) || [])]
}

/** Why a step with a merge tag cannot be approved, or null. Approve and the checklist row share it. */
export function mergeTagProblem(draft: { subject: string; body: string }): string | null {
  const tags = unfilledTags(draft)
  return tags.length ? `Replace ${tags.join(', ')} with the real words. My referral emails are sent exactly as written; nothing fills a merge tag.` : null
}

/** "Fix the gaps" may add the shared sign-off tag. On RCG it becomes my name (PLAT-871). */
export function fillSenderName(text: string, senderName: string): string {
  return text.replace(/\{\{\s*sender_name\s*\}\}/gi, senderName)
}

export type ReferralRow = { id: string; title: string; state: 'pass' | 'fail'; measured: string | number | null; limit: string | number | null; reason: string; howToPass: string }

export function referralRuleRows(draft: { subject: string; body: string; stepIndex: number }): ReferralRow[] {
  const words = draft.body.trim() ? draft.body.trim().split(/\s+/).length : 0
  const needsSubject = draft.stepIndex === 0 || Boolean(draft.subject.trim())
  const subjectOk = !needsSubject || subjectIsAllowed(draft.subject)
  const copy = referralCopyProblems(`${draft.subject}\n${withReferralDisclosure(draft.body)}`)
  const tags = unfilledTags(draft)
  return [
    {
      id: 'referral.merge-tags',
      title: 'No merge tags (sent as written)',
      state: tags.length ? 'fail' : 'pass',
      measured: tags.length ? tags.join(', ') : null,
      limit: null,
      reason: mergeTagProblem(draft) || '',
      howToPass: 'Write the real words. Nothing fills {{...}} in my referral emails.',
    },
    { id: 'referral.body', title: 'Body written', state: words ? 'pass' : 'fail', measured: `${words} ${words === 1 ? 'word' : 'words'}`, limit: null, reason: words ? '' : 'The body is empty.', howToPass: 'Write the email body.' },
    {
      id: 'referral.subject',
      title: draft.stepIndex === 0 ? 'Subject (first email)' : 'Subject (follow-up)',
      state: subjectOk ? 'pass' : 'fail',
      measured: draft.subject.trim() ? `${draft.subject.trim().length} characters` : draft.stepIndex === 0 ? 'empty' : 'empty: replies in the same thread',
      limit: null,
      reason: subjectOk ? '' : 'Subject is required and cannot be all lowercase.',
      howToPass: draft.stepIndex === 0 ? 'A subject that is not all lowercase.' : 'Leave it empty to reply in the same thread, or write one that is not all lowercase.',
    },
    {
      id: 'referral.copy',
      title: 'Referral rules (disclosure, no promises)',
      state: copy.length ? 'fail' : 'pass',
      measured: copy.length ? `${copy.length} ${copy.length === 1 ? 'problem' : 'problems'}` : null,
      limit: null,
      reason: copy.join(' '),
      howToPass: 'No income or job promises, no posing as the platform. The referral disclosure is added when it sends.',
    },
  ]
}

/** The same problems Approve reports, in the same order. */
export function referralRuleProblems(draft: { subject: string; body: string; stepIndex: number }): string[] {
  const rows = referralRuleRows(draft)
  const copy = referralCopyProblems(`${draft.subject}\n${withReferralDisclosure(draft.body)}`)
  const body = rows.find((r) => r.id === 'referral.body')!
  const subject = rows.find((r) => r.id === 'referral.subject')!
  return [...(body.state === 'fail' ? ['Write the email body.'] : []), ...(subject.state === 'fail' ? [subject.reason] : []), ...copy]
}
