import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { analyticsTags, isStaffPath, validGaId, validGtmId } from './analytics-tags'

const ROB_INLINE = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`

test('PLAT-871: GTM id validation', () => {
  assert.equal(validGtmId('GTM-TEST123'), 'GTM-TEST123')
  assert.equal(validGtmId('  GTM-TEST123 \n'), 'GTM-TEST123')
  for (const bad of [undefined, null, '', 'GTM-', 'gtm-test123', 'GTM-abc', 'G-TEST123', 'GTM-TEST 123', "GTM-A');alert(1)//", 'GTM-A&x=1', 'xGTM-TEST123']) {
    assert.equal(validGtmId(bad), '', String(bad))
  }
})

test('PLAT-871: GA4 id validation', () => {
  assert.equal(validGaId(' G-ABC123 '), 'G-ABC123')
  for (const bad of [undefined, '', 'G-', 'g-abc', 'GTM-TEST123', "G-A'"]) assert.equal(validGaId(bad), '', String(bad))
})

test('PLAT-871: staff paths', () => {
  for (const p of ['/staff', '/staff/', '/staff/sign-in', '/staff/blog/1']) assert.equal(isStaffPath(p), true, p)
  for (const p of ['/', '/about', '/staffing', '/blog/staff']) assert.equal(isStaffPath(p), false, p)
})

test('PLAT-871: GTM only is exactly the snippet Google gave', () => {
  assert.deepEqual(analyticsTags({ gtmId: 'GTM-TEST123', path: '/' }), {
    src: 'https://www.googletagmanager.com/gtm.js?id=GTM-TEST123',
    inline: ROB_INLINE,
  })
})

test('PLAT-871: G- only loads gtag/js and configures it', () => {
  assert.deepEqual(analyticsTags({ gaId: 'G-ABC123', path: '/about' }), {
    src: 'https://www.googletagmanager.com/gtag/js?id=G-ABC123',
    inline: `${ROB_INLINE}  gtag('config', 'G-ABC123');\n`,
  })
})

test('PLAT-871: both ids render the GTM snippet plus the GA4 config', () => {
  assert.deepEqual(analyticsTags({ gtmId: 'GTM-TEST123', gaId: 'G-ABC123', path: '/' }), {
    src: 'https://www.googletagmanager.com/gtm.js?id=GTM-TEST123',
    inline: `${ROB_INLINE}  gtag('config', 'G-ABC123');\n`,
  })
})

test('PLAT-871: nothing without a valid id, nothing on staff', () => {
  assert.equal(analyticsTags({ path: '/' }), null)
  assert.equal(analyticsTags({ gtmId: 'nope', gaId: 'nope', path: '/' }), null)
  for (const path of ['/staff', '/staff/sign-in', '/staff/seo']) {
    assert.equal(analyticsTags({ gtmId: 'GTM-TEST123', gaId: 'G-ABC123', path }), null, path)
  }
})

test('PLAT-871: no tag id is hardcoded in the code', () => {
  for (const f of ['lib/site/analytics-tags.ts', 'components/site/site-analytics.tsx', 'app/layout.tsx']) {
    const src = readFileSync(f, 'utf8')
    assert.doesNotMatch(src, /GTM-[A-Z0-9]{4,}/, f)
    assert.doesNotMatch(src, /['"`]G-[A-Z0-9]{4,}/, f)
  }
})

test('PLAT-871: google-site-verification token comes only from a valid env value', async () => {
  const { googleSiteVerification } = await import('./analytics-tags')
  assert.deepEqual(googleSiteVerification(' abc_DEF-123 '), { google: 'abc_DEF-123' })
  for (const bad of [undefined, null, '', '   ', 'abc def', 'abc"><script>', 'abc=', 'a.b', 'a/b']) {
    assert.equal(googleSiteVerification(bad), undefined, String(bad))
  }
  const layout = readFileSync('app/layout.tsx', 'utf8')
  assert.match(layout, /verification: googleSiteVerification\(process\.env\.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION\)/)
  // The tag sits in <head> (Search Console's tag check looks there).
  assert.match(layout, /<head>\s*<SiteAnalytics \/>\s*<\/head>/)
})
