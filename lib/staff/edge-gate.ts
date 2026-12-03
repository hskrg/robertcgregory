/**
 * Middleware gate for /staff pages (PLAT-577 P2). Runs on the edge, so it checks the session
 * cookie with Web Crypto (same HMAC and payload as lib/staff/session.ts). Signed out: 307 to
 * sign-in with returnTo. Signed in but not an owner: 403. The desk layout checks again on the server.
 */
import { isStaffOwner } from './owners'

type Env = Record<string, string | undefined>

function fromB64url(s: string): Uint8Array {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)
  const bin = atob(b64)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

function toB64url(bytes: Uint8Array): string {
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export async function verifySessionEdge(raw: string | null | undefined, env: Env, now = Date.now()): Promise<{ email: string } | null> {
  const secret = env.ACCOUNT_SESSION_SECRET?.trim()
  if (!secret || secret.length < 16 || !raw) return null
  const [body, sig] = raw.split('.')
  if (!body || !sig) return null
  try {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify'])
    const sigBytes = fromB64url(sig)
    // The server compares the signature as text (session.ts), so only its one exact spelling passes
    // there. base64url leaves the last character's low bits unused: a different last character can
    // decode to the same bytes. Refuse any spelling but the exact one, so both checks agree.
    if (toB64url(sigBytes) !== sig) return null
    const ok = await crypto.subtle.verify('HMAC', key, sigBytes as BufferSource, new TextEncoder().encode(body))
    if (!ok) return null
    const p = JSON.parse(new TextDecoder().decode(fromB64url(body))) as { email?: unknown; exp?: unknown }
    if (typeof p.email !== 'string' || !p.email || typeof p.exp !== 'number' || p.exp < now) return null
    return { email: p.email }
  } catch {
    return null
  }
}

export type EdgeDecision = { kind: 'pass' } | { kind: 'redirect'; to: string } | { kind: 'forbidden' }

/** Decide for one request path. /staff/sign-in is always open. */
export async function staffEdgeDecision(pathWithSearch: string, cookie: string | undefined, env: Env, now = Date.now()): Promise<EdgeDecision> {
  const path = pathWithSearch.split('?')[0]
  if (path === '/staff/sign-in' || path.startsWith('/staff/sign-in/')) return { kind: 'pass' }
  const s = await verifySessionEdge(cookie, env, now)
  if (!s) return { kind: 'redirect', to: `/staff/sign-in?returnTo=${encodeURIComponent(pathWithSearch)}` }
  if (!isStaffOwner(s.email, env)) return { kind: 'forbidden' }
  return { kind: 'pass' }
}
