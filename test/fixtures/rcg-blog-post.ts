/** Test-only: an RCG blog post that passes every publish check (PLAT-551). Not imported by the app. */
const DISCLOSURE = "I'm an independent micro1/Mercor referral partner and may earn a referral bonus."

const para = (topic: string) =>
  `Project work in ${topic} runs for weeks or months, and hours change as projects open and close. ` +
  `Read each listing, finish the assessment carefully, and keep notes on what reviewers ask for. ` +
  `People who do well treat every task like a small client job, ask clear questions, and track their own quality scores. ` +
  `Expect quiet weeks between projects and plan around them instead of counting on steady hours.`

const section = (h: string, topic: string, extra = '') =>
  [`## ${h}`, '', para(topic), '', para(`${topic} reviews`), '', para(`${topic} onboarding`), extra ? `\n${extra}\n` : ''].join('\n')

export function readyRcgPost(over: Record<string, unknown> = {}) {
  const body = [
    'AI data training work is project based. This guide covers what AI data training roles are, how the assessments work, and what to expect once you are in. ' +
      DISCLOSURE,
    '',
    '![Laptop on a desk with an annotation tool open](https://robertcgregory.com/blog-media/desk.png)',
    '',
    section('Understand What AI Data Training Roles Involve', 'AI data training', '> Treat each project as temporary, and you will plan better.'),
    section(
      'Compare the Main Platforms Side by Side',
      'platform comparison',
      '| Platform | Work type | Screening |\n| --- | --- | --- |\n| micro1 | Expert projects | AI interview |\n| Mercor | Expert projects | Interview and tests |',
    ),
    section('Prepare for the Assessment Step by Step', 'assessment prep', '![Checklist for an assessment](https://robertcgregory.com/blog-media/check.png)'),
    section('Succeed Once You Join a Project', 'project success', 'See the official help pages at [micro1 help](https://www.micro1.ai/faq) and [Mercor help](https://www.mercor.com/faq).'),
    section('Set Clear Expectations for Hours and Length', 'expectations', 'More on this in [the blog](https://robertcgregory.com/blog), [my home page](https://robertcgregory.com/), [find projects](https://robertcgregory.com/find-projects), and [UGC work](https://robertcgregory.com/ugc-work).'),
    '## Frequently asked questions',
    '',
    '### How long do projects last?',
    '',
    'Most run for weeks or months, and some end early.',
    '',
    '### Are hours steady?',
    '',
    'No. Hours vary and work starts and stops.',
    '',
    '### Is there an assessment?',
    '',
    'Yes. Most platforms screen with tests or an AI interview.',
    '',
    '### Do I need a degree?',
    '',
    'Some expert projects ask for one. Check each listing.',
    '',
    '## Conclusion and next steps',
    '',
    para('next steps'),
    '',
    para('your first application'),
    '',
    '[Read the AI training work guide](https://robertcgregory.com/ai-training)',
  ].join('\n')
  return {
    title: 'Land AI Data Training Work With a Clear Plan',
    slug: 'ai-data-training-work-plan',
    date: '2026-12-01',
    category: 'AI data training',
    excerpt: 'What AI data training project work is, how hiring works, and what to expect.',
    seoDescription:
      'AI data training work explained: what the roles are, how assessments work, how to do well, and why projects run for weeks or months, not years.',
    targetQuery: 'AI data training work',
    secondaryKeywords: 'assessment, project work',
    featuredImage: 'https://robertcgregory.com/blog-media/hero.png',
    featuredImageAlt: 'RG crest over a laptop',
    minutes: 8,
    bodyMarkdown: body,
    ...over,
  }
}
