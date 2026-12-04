import assert from 'node:assert/strict'
import test from 'node:test'
import '../test/react-global'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { SiteAnalyticsTags } from '@/components/site/site-analytics'

const render = (props: { gtmId?: string; gaId?: string; path: string }) =>
  renderToStaticMarkup(createElement(SiteAnalyticsTags, props))

const ROB_INLINE = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`

test('PLAT-871: GTM only renders the two script elements Google gave', () => {
  const html = render({ gtmId: 'GTM-TEST123', path: '/' })
  assert.match(html, /<script async="" src="https:\/\/www\.googletagmanager\.com\/gtm\.js\?id=GTM-TEST123"><\/script>/)
  assert.ok(html.includes(`>${ROB_INLINE}</script>`), html)
  assert.doesNotMatch(html, /gtag\('config'/)
  assert.ok(html.indexOf('gtm.js?id=') < html.indexOf('window.dataLayer'))
})

test('PLAT-871: G- only renders gtag/js and the config', () => {
  const html = render({ gaId: 'G-ABC123', path: '/about' })
  assert.match(html, /<script async="" src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-ABC123"><\/script>/)
  assert.ok(html.includes(`${ROB_INLINE}  gtag('config', 'G-ABC123');\n</script>`), html)
  assert.doesNotMatch(html, /gtm\.js/)
})

test('PLAT-871: both renders the GTM snippet and the GA4 config', () => {
  const html = render({ gtmId: 'GTM-TEST123', gaId: 'G-ABC123', path: '/blog' })
  assert.match(html, /gtm\.js\?id=GTM-TEST123"/)
  assert.ok(html.includes(`${ROB_INLINE}  gtag('config', 'G-ABC123');\n</script>`), html)
  assert.doesNotMatch(html, /gtag\/js/)
})

test('PLAT-871: nothing on /staff or without a valid id', () => {
  for (const path of ['/staff', '/staff/sign-in', '/staff/seo']) {
    assert.equal(render({ gtmId: 'GTM-TEST123', gaId: 'G-ABC123', path }), '', path)
  }
  assert.equal(render({ path: '/' }), '')
  assert.equal(render({ gtmId: 'gtm-bad', gaId: 'UA-1', path: '/' }), '')
})
