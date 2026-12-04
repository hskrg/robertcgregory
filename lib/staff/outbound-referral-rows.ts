/**
 * The referral email rules as checklist rows (PLAT-871), so the step shows red or green for the
 * rules Approve enforces on top of the shared copy checklist: a body, a subject where one is
 * needed, and the referral copy rules with the disclosure as it is sent.
 *
 * Browser-safe (the @hskrg/rcg index only). It must agree with robDraftProblems in
 * @hskrg/rcg/server, which Approve runs; outbound-writer.test.ts pins the two together.
 */
import { referralCopyProblems, subjectIsAllowed, withReferralDisclosure } from '@hskrg/rcg'

export type ReferralRow = { id: string; title: string; state: 'pass' | 'fail'; measured: string | number | null; limit: string | number | null; reason: string; howToPass: string }

export function referralRuleRows(draft: { subject: string; body: string; stepIndex: number }): ReferralRow[] {
  const words = draft.body.trim() ? draft.body.trim().split(/\s+/).length : 0
  const needsSubject = draft.stepIndex === 0 || Boolean(draft.subject.trim())
  const subjectOk = !needsSubject || subjectIsAllowed(draft.subject)
  const copy = referralCopyProblems(`${draft.subject}\n${withReferralDisclosure(draft.body)}`)
  return [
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
  return [...(rows[0].state === 'fail' ? ['Write the email body.'] : []), ...(rows[1].state === 'fail' ? [rows[1].reason] : []), ...copy]
}
