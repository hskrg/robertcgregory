import assert from 'node:assert/strict'
import { test } from 'node:test'
import { rcgFixGaps, rcgVoiceFix } from './fix-gaps'

test('PLAT-862: the RCG voice fix is code only (we/our/us to I/my/me) and skips first-person copy', () => {
  const v = rcgVoiceFix({ caption: 'We help our clients grow.', title: '' })
  assert.ok(v)
  assert.doesNotMatch(v.caption, /\b(we|our)\b/i)
  assert.equal(rcgVoiceFix({ caption: 'I help my clients grow.', title: '' }), null)
})

test('Fix the gaps answers 501 until the vendored package has socialFixGaps', async () => {
  const out = await rcgFixGaps({ id: 'r1' } as never, {}, [], { server: {} })
  assert.deepEqual(out, { ok: false, status: 501, error: 'Fix the gaps on the server needs the latest @hskrg/social.' })
})
