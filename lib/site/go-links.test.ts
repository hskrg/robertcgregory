import assert from 'node:assert/strict'
import test from 'node:test'
import { GO_ALLOWED_HOSTS, GO_LINKS, goDestination, isGoSlug } from './go-links'
import { goResponse } from './go-route'
import { activePlatforms, PLATFORMS } from './platforms'
import { goLinkProblems } from '../staff/blog-rules'

test('PLAT-553: every /go slug lands on https at an allowed referral host', () => {
  const slugs = Object.keys(GO_LINKS)
  assert.deepEqual(slugs.sort(), ['launchpoint', 'micro1', 'sideshift'])
  for (const slug of slugs) {
    const to = goDestination(slug)
    assert.ok(to, slug)
    const url = new URL(to)
    assert.equal(url.protocol, 'https:', slug)
    assert.ok((GO_ALLOWED_HOSTS as readonly string[]).includes(url.hostname), `${slug} -> ${url.hostname}`)
  }
})

test('PLAT-553: Mercor has no /go link until the new link is saved (the 29trS link is retired)', () => {
  assert.equal(goDestination('mercor'), null)
  for (const slug of Object.keys(GO_LINKS)) assert.doesNotMatch(String(goDestination(slug)), /29trS/)
})

test('PLAT-553: /go is not an open redirect; anything off the map is null', () => {
  const attacks = [
    '', ' ', 'mercor', 'dataannotation', 'MICRO1', 'micro1 ', 'micro1/', 'micro1%2F', 'micro1?to=https://evil.com',
    '//evil.com', 'https://evil.com', 'evil.com', '../micro1', '..%2Fmicro1', '__proto__', 'constructor', 'toString',
    'hasOwnProperty', 'valueOf', 'prototype', 'billo', 'insense', 'joinbrands',
  ]
  for (const slug of attacks) {
    assert.equal(isGoSlug(slug), false, slug)
    assert.equal(goDestination(slug), null, slug)
  }
})

test('PLAT-553: /go responds 307 for a listed slug and 404 for an unknown one', async () => {
  const ok = goResponse('micro1')
  assert.equal(ok.status, 307)
  assert.equal(ok.headers.get('location'), goDestination('micro1'))
  assert.match(ok.headers.get('x-robots-tag') || '', /noindex/)
  assert.equal(ok.headers.get('cache-control'), 'no-store')

  for (const slug of ['nope', '//evil.com', 'mercor', '__proto__']) {
    const res = goResponse(slug)
    assert.equal(res.status, 404, slug)
    assert.equal(res.headers.get('location'), null, slug)
  }

  const route = await import('../../app/go/[slug]/route')
  const viaRoute = await route.GET(new Request('https://robertcgregory.com/go/sideshift'), { params: Promise.resolve({ slug: 'sideshift' }) })
  assert.equal(viaRoute.status, 307)
  assert.equal(viaRoute.headers.get('location'), goDestination('sideshift'))
  const missing = await route.GET(new Request('https://robertcgregory.com/go/x'), { params: Promise.resolve({ slug: 'x' }) })
  assert.equal(missing.status, 404)
})

test('PLAT-553: platform data never shows a guessed field, a draft, or DataAnnotation as a platform', () => {
  assert.ok(!PLATFORMS.some((p) => /dataannotation/i.test(p.id)))
  for (const p of PLATFORMS) {
    if (p.goSlug) assert.ok(isGoSlug(p.goSlug), p.id)
    for (const [k, v] of Object.entries(p.confirmed)) {
      assert.ok(v && v.value && /^https:\/\//.test(v.sourceUrl) && /^\d{4}-\d{2}-\d{2}$/.test(v.checked), `${p.id}.${k}`)
    }
  }
  const active = activePlatforms().map((p) => p.id)
  for (const draft of ['billo', 'insense', 'joinbrands']) assert.ok(!active.includes(draft), draft)
  assert.deepEqual(activePlatforms('ai-jobs').map((p) => p.id), ['micro1', 'mercor'])
  assert.deepEqual(activePlatforms('ugc').map((p) => p.id), ['sideshift', 'launchpoint'])
})

test('PLAT-553: blog preflight flags /go links that are not on the map', () => {
  const body = [
    'See [micro1](/go/micro1) and [SideShift](https://robertcgregory.com/go/sideshift).',
    'Not ours: [x](https://example.com/go/whatever).',
    'Broken: [Mercor](/go/mercor) and [y](https://www.robertcgregory.com/go/nope) and [z](/go/nope).',
  ].join('\n')
  const problems = goLinkProblems(body)
  assert.equal(problems.length, 2)
  assert.match(problems[0], /\/go\/mercor/)
  assert.match(problems[1], /\/go\/nope/)
  assert.deepEqual(goLinkProblems('Read [the platforms](/platforms).'), [])
})
