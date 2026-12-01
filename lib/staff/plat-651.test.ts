/**
 * PLAT-651 (Rob 12/1): RCG LinkedIn and YouTube Connect/Reconnect start on hskrg.com (registered
 * callbacks, Rob's HSKRG Staff session) and come back to RCG Staff Accounts, not the old hskrg.com
 * Referrals desk. Facebook, Instagram and TikTok stay on Buffer.
 */
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { RCG_ACCOUNTS_RETURN, rcgReturnUrl, robConnectStartUrl } from '@hskrg/rcg'
import { RCG_BUFFER_CONNECT_URL, connectUrlFor } from './social-api'
import { rcgSocialApi } from './social-adapter'

const EXPECTED = (ch: string) =>
  `https://hskrg.com/api/staff/social/oauth/${ch}/start?returnPath=${encodeURIComponent('https://robertcgregory.com/staff/social/accounts')}`

test('PLAT-651: LinkedIn and YouTube Connect/Reconnect start on hskrg.com and return to RCG Accounts', () => {
  const api = rcgSocialApi(async () => new Response('{}'))
  for (const ch of ['linkedin', 'youtube'] as const) {
    assert.equal(connectUrlFor(ch), EXPECTED(ch))
    assert.equal(api.connectUrl?.(ch), EXPECTED(ch))
    // Same link as the hskrg.com reconnect reminders (platform robReconnectUrl uses robConnectStartUrl).
    assert.equal(connectUrlFor(ch), robConnectStartUrl(ch))
    assert.doesNotMatch(connectUrlFor(ch), /platform\.hskrg\.com|view%3Dreferrals|view=referrals/)
  }
  assert.equal(RCG_ACCOUNTS_RETURN, 'https://robertcgregory.com/staff/social/accounts')
})

test('PLAT-651: the return is exactly robertcgregory.com Accounts; external returns are refused', () => {
  assert.equal(rcgReturnUrl(RCG_ACCOUNTS_RETURN), RCG_ACCOUNTS_RETURN)
  for (const bad of ['https://evil.com/staff/social/accounts', 'https://robertcgregory.com.evil.com/staff/social/accounts', 'https://robertcgregory.com/staff', '//robertcgregory.com/staff/social/accounts']) {
    assert.equal(rcgReturnUrl(bad), null, bad)
  }
})

test('PLAT-651: Facebook, Instagram and TikTok are unchanged (Buffer)', () => {
  const api = rcgSocialApi(async () => new Response('{}'))
  for (const ch of ['facebook', 'instagram', 'tiktok']) {
    assert.equal(connectUrlFor(ch), RCG_BUFFER_CONNECT_URL)
    assert.equal(api.connectUrl?.(ch), 'https://publish.buffer.com')
  }
})
