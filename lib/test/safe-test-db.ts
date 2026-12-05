/**
 * PLAT-809: the one gate for DB tests. Tests read only TEST_DATABASE_URL, never DATABASE_URL, and skip
 * loudly when that is unset, when NODE_ENV is production, or when the host looks like production.
 * Production for RCG is Neon (scripts/rcg-go-live.sh checks *.neon.tech; pooled hosts carry -pooler); other managed hosts are refused too.
 * Messages carry only the host, never the URL (it holds a password).
 */

export const PROD_HOST_PATTERNS: readonly RegExp[] = [
  /\.neon\.tech$/i,
  /\.neon\.build$/i,
  /-pooler\./i,
  /\.vercel-storage\.com$/i,
  /\.supabase\.(co|com)$/i,
  /\.rds\.amazonaws\.com$/i,
]

type Env = Record<string, string | undefined>

export function redactedHost(url: string): string {
  try {
    const u = new URL(url)
    return u.hostname || u.searchParams.get('host') || '(no host)'
  } catch {
    return '(unparseable url)'
  }
}

export function isProdDbHost(host: string): boolean {
  return PROD_HOST_PATTERNS.some((p) => p.test(host))
}

export type TestDbCheck = { ok: true; url: string } | { ok: false; reason: string }

export function checkTestDatabase(env: Env = process.env): TestDbCheck {
  const url = env.TEST_DATABASE_URL || ''
  if (env.NODE_ENV === 'production') return { ok: false, reason: 'PLAT-809: NODE_ENV=production, DB tests refuse to run' }
  if (!url) return { ok: false, reason: 'PLAT-809: TEST_DATABASE_URL unset (DATABASE_URL is never used by tests); set it to a throwaway local Postgres' }
  const host = redactedHost(url)
  if (isProdDbHost(host)) return { ok: false, reason: `PLAT-809: refusing production-looking DB host ${host}` }
  return { ok: true, url }
}

/** For node:test's `skip` option: false when safe, otherwise the loud reason. */
export function skipUnlessSafeTestDb(env: Env = process.env): string | false {
  const r = checkTestDatabase(env)
  if (r.ok) return false
  console.warn(`[skip] ${r.reason}`)
  return r.reason
}

/** The test URL; throws when unsafe so nothing can connect by accident. */
export function testDatabaseUrl(env: Env = process.env): string {
  const r = checkTestDatabase(env)
  if (!r.ok) throw new Error(r.reason)
  return r.url
}
