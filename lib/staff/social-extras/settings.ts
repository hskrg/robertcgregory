/**
 * RCG Social settings (PLAT-871 line 10). Business Rocket's Settings page is its Accounts tab plus
 * the workspace's ad account ids, conversion pixel and paid add-on. RCG has none of those three
 * (ads are off across the fleet, and RCG sells nothing), so under Accounts this page shows the
 * rules my posts already run on, read from the same @hskrg/rcg constants the desk enforces.
 * Read only: nothing here is a second copy of a rule, and nothing can drift from the code.
 */
import { ROB_REFERRALS_DISCLOSURE, ROB_REFERRALS_VOICE_NAME, ROB_REFERRAL_CHANNELS, robFormatsFor } from '@hskrg/rcg'

export type RcgChannelSetting = { channel: string; label: string; route: string; formats: string; weeklyCap: string; shortsCap: string; longCap: string }

const FORMAT_LABEL: Record<string, string> = { feed: 'Image + text', short: 'Short video', long: 'Long video', story: 'Story', reel: 'Reel' }
const BUFFER = new Set(['facebook', 'instagram', 'tiktok'])
const cap = (n: number | null, unit: string) => (n == null ? 'No separate limit' : `${n} ${unit}${n === 1 ? '' : 's'} a week`)

/** One row per channel: how it sends, what it takes and its weekly limits. */
export function rcgChannelSettings(): RcgChannelSetting[] {
  return ROB_REFERRAL_CHANNELS.map((c) => ({
    channel: c.key,
    label: c.label,
    route: BUFFER.has(c.key) ? 'Through my RCG Buffer login' : 'Directly, from the connection on hskrg.com',
    formats: robFormatsFor(c.key).map((f) => FORMAT_LABEL[f] || f).join(', ') || 'None',
    weeklyCap: `${c.weeklyCap} posts a week`,
    shortsCap: cap(c.shortsCap, 'Short'),
    longCap: cap(c.longCap, 'long video'),
  }))
}

export type RcgSocialRule = { label: string; value: string }

/** The desk-wide rules, in plain words. */
export function rcgSocialRules(): RcgSocialRule[] {
  return [
    { label: 'Before a post can go out', value: 'It has to pass the preflight checklist. A post that fails is held on Queue with how to pass.' },
    { label: 'Voice', value: 'First person. I write as "I", never "we".' },
    { label: 'Disclosure on referral posts', value: ROB_REFERRALS_DISCLOSURE },
    { label: 'Voiceover', value: `The ${ROB_REFERRALS_VOICE_NAME} voice, with a monthly soft cap shown on Queue.` },
    { label: 'Pictures', value: 'A mix of my own past stills, Unsplash and made images. A picture comes back on the same channel only after 90 days.' },
    { label: 'Ads account, conversion pixel, paid add-on', value: 'None. Ads are off for every brand, and I sell nothing through this desk.' },
  ]
}
