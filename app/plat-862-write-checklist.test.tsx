/**
 * PLAT-862: the shared social checklist (SocialDraftChecklist, same registry preflight runs) on the
 * RCG Write form, and Fix the gaps rewriting draft text only. Fixtures only: no database, no network.
 */
import assert from 'node:assert/strict'
import test from 'node:test'
import '../test/react-global'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { RcgSocialWrite, rcgDraftForChecks, rcgFixDraftText, type Draft } from '@/components/staff/social/write-form'

const draft = (o: Partial<Draft> = {}): Draft => ({
  postId: '',
  network: 'linkedin',
  format: 'image',
  link: 'none',
  roleId: '',
  title: '',
  caption: 'I build AI training data on micro1. 😀😀 #ai #ai #ai',
  keepCaption: false,
  date: '',
  time: '',
  mediaUrl: 'https://cdn.example.com/a.jpg',
  coverUrl: '',
  galleryPostId: '',
  ...o,
})

test('Write form renders with the shared checklist mounted', () => {
  const html = renderToStaticMarkup(createElement(RcgSocialWrite, {}))
  assert.match(html, /data-rcg-write/)
  assert.match(html, /Save draft/)
})

test('the form maps to the shared check input', () => {
  assert.deepEqual(rcgDraftForChecks(draft()).imageUrls, ['https://cdn.example.com/a.jpg'])
  const v = rcgDraftForChecks(draft({ network: 'youtube', format: 'short', title: 'T', mediaUrl: 'https://cdn.example.com/a.mp4' }))
  assert.equal(v.videoUrl, 'https://cdn.example.com/a.mp4')
  assert.equal(v.title, 'T')
  assert.deepEqual(v.imageUrls, [])
})

test('Fix the gaps only rewrites draft text and never calls the network', async () => {
  const realFetch = globalThis.fetch
  let calls = 0
  globalThis.fetch = (async () => {
    calls++
    throw new Error('no network')
  }) as typeof fetch
  try {
    const d = draft()
    const { next, message } = await rcgFixDraftText(d, [])
    assert.equal(calls, 0)
    assert.equal(typeof message, 'string')
    const { caption, title, ...rest } = next
    const { caption: _c, title: _t, ...restBefore } = d
    assert.deepEqual(rest, restBefore)
    assert.equal(typeof caption, 'string')
    assert.equal(typeof title, 'string')
  } finally {
    globalThis.fetch = realFetch
  }
})
