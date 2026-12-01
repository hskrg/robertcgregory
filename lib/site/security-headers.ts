/**
 * PLAT-649: the security headers every robertcgregory.com response sends, the same set Pavilion
 * ships (onpavilion frontend/next.config.js): HSTS, no framing, nosniff, a strict referrer and
 * permissions policy, and a CSP that blocks framing and plugins while allowing the https media and
 * APIs Staff uses (R2 media, hskrg.com handoff and OAuth links). No imports, so next.config can load it.
 */
export type HeaderPair = { key: string; value: string }

export function rcgCsp(dev = false): string {
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self' https:",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "img-src 'self' data: blob: https:",
    "media-src 'self' blob: https:",
    "font-src 'self' data: https:",
    "style-src 'self' 'unsafe-inline' https:",
    // Next inlines its bootstrap scripts. 'unsafe-eval' only for next dev (React refresh); no vendor needs it.
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''} https:`,
    "connect-src 'self' https: wss:",
    "frame-src 'self' https:",
    // next dev runs on http://localhost; upgrading its requests would break it.
    ...(dev ? [] : ['upgrade-insecure-requests']),
  ].join('; ')
}

export function rcgSecurityHeaders(dev = false): HeaderPair[] {
  return [
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
    { key: 'Content-Security-Policy', value: rcgCsp(dev) },
  ]
}

/** Staff and its APIs: never indexed, never cached by a shared cache (BR web/middleware.ts pattern). */
export const RCG_STAFF_HEADERS: readonly HeaderPair[] = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
export const RCG_STAFF_API_HEADERS: readonly HeaderPair[] = [
  { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
  { key: 'Vary', value: 'Cookie' },
]

/** The next.config headers() list. */
export function rcgHeaderRules(dev = false): { source: string; headers: HeaderPair[] }[] {
  return [
    { source: '/:path*', headers: rcgSecurityHeaders(dev) },
    { source: '/staff/:path*', headers: [...RCG_STAFF_HEADERS] },
    { source: '/api/staff/:path*', headers: [...RCG_STAFF_API_HEADERS] },
  ]
}
