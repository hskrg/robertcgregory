/** PLAT-861 soft voice caps on the RCG desk: the platform status as the desk bar, and the approve call. */
import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { approveRcgVoiceOverage, readRcgVoiceCap, toStaffVoiceCap } from './data/voice-cap'
import { rcgSocialApi } from './social-adapter'

const ENV = { HSKRG_TTS_SECRET: 'tts-secret', HSKRG_PLATFORM_ORIGIN: 'https://platform.example' }
const STATUS = { month: '2026-12', used: 19_500, cap: 24_000, baseCap: 24_000, ceiling: 48_000, pending: null, line: 'Voice 2026-12: 19,500 of 24,000 characters (81%). Near the cap.' }

describe('RCG voice cap', () => {
  it('maps the platform status to the desk bar; garbage is null', () => {
    assert.deepEqual(toStaffVoiceCap(STATUS, true), { ...STATUS, canApprove: true })
    assert.equal(toStaffVoiceCap({ error: 'x' }, true), null)
  })

  it('reads product rcg, workspace rob-referrals with the TTS secret; no secret, no bar', async () => {
    const calls: string[] = []
    const fetchImpl = (async (url: string, init?: RequestInit) => {
      calls.push(`${url} ${(init?.headers as Record<string, string>).Authorization}`)
      return new Response(JSON.stringify(STATUS), { status: 200 })
    }) as typeof fetch
    assert.equal((await readRcgVoiceCap(ENV, fetchImpl))?.used, 19_500)
    assert.equal(calls[0], 'https://platform.example/api/staff/social/tts/cap?product=rcg&workspace=rob-referrals Bearer tts-secret')
    assert.equal(await readRcgVoiceCap({}, fetchImpl), null)
  })

  it('approve sends the signed-in owner email; a platform refusal comes back as the error', async () => {
    let sent: Record<string, unknown> = {}
    const ok = (async (_u: string, init?: RequestInit) => {
      sent = JSON.parse(String(init?.body))
      return new Response(JSON.stringify({ ...STATUS, cap: 30_000, line: 'Voice 2026-12: 19,500 of 30,000' }), { status: 200 })
    }) as typeof fetch
    const out = await approveRcgVoiceOverage(ENV, { approvedBy: 'gregory.robert.c@gmail.com', chars: 6000 }, ok)
    assert.deepEqual(sent, { product: 'rcg', workspace: 'rob-referrals', approvedBy: 'gregory.robert.c@gmail.com', chars: 6000 })
    assert.equal(out.ok && out.voiceCap?.cap, 30_000)
    const refused = (async () => new Response(JSON.stringify({ error: 'Only the owner can approve voice over the cap.' }), { status: 403 })) as typeof fetch
    assert.deepEqual(await approveRcgVoiceOverage(ENV, { approvedBy: 'qa@x.y' }, refused), { ok: false, status: 403, error: 'Only the owner can approve voice over the cap.' })
  })

  it('the desk adapter posts approveVoiceOverage to the RCG social API', async () => {
    const posts: Array<Record<string, unknown>> = []
    const api = rcgSocialApi(async (_path, init) => {
      posts.push(JSON.parse(String(init?.body || '{}')))
      return new Response(JSON.stringify({ ok: true, line: 'approved' }), { status: 200 })
    })
    assert.deepEqual(await api.approveVoiceOverage!({ chars: 6000 }), { line: 'approved' })
    assert.deepEqual(posts[0], { action: 'approveVoiceOverage', chars: 6000 })
  })
})
