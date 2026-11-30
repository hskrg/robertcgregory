/**
 * Holdco brand switcher and warp redeem for RCG Staff (PLAT-577 R1). Same shapes as Business
 * Rocket (lib/staff/holdco-switcher.ts, holdco-accept). LOCAL UNTIL H1: the switcher list moves to
 * one shared list in @hskrg/staff-app, and HSKRG's brand-handoff gains product=rcg in H2.
 */
import { createHmac, timingSafeEqual } from 'node:crypto'

type Env = Record<string, string | undefined>

export type HoldcoBrandItem = { id: string; label: string; href: string; current: boolean }

export function holdcoBrandSwitcherItems(env: Env = process.env): HoldcoBrandItem[] {
  const origin = (env.NEXT_PUBLIC_HSKRG_ORIGIN || env.HSKRG_ORIGIN || 'https://hskrg.com').trim().replace(/\/$/, '')
  const handoff = (product: string) => `${origin}/api/staff/platform/brand-handoff?product=${product}&view=home`
  return [
    { id: 'hskrg', label: 'HSKRG', href: `${origin}/staff`, current: false },
    { id: 'pavilion', label: 'Pavilion', href: handoff('pavilion'), current: false },
    { id: 'businessrocket', label: 'Business Rocket', href: handoff('businessrocket'), current: false },
    { id: 'auraflux', label: 'AuraFlux', href: handoff('auraflux'), current: false },
    { id: 'rcg', label: 'RCG', href: '/staff', current: true },
  ]
}

export type StaffWarpPayload = { v: 1; email: string; organizationId: string; host: string; exp: number }

/**
 * The secret for HSKRG -> RCG handoffs (PLAT-595): RCG_WARP_SECRET, which only the RCG handoff uses
 * (HSKRG's brand-handoff signs product=rcg with it). STAFF_WARP_SECRET is the fallback only when
 * RCG_WARP_SECRET is unset. RCG has no provision key.
 */
export function rcgWarpSecret(env: Env = process.env): string | null {
  const own = env.RCG_WARP_SECRET?.trim()
  const s = own || env.STAFF_WARP_SECRET?.trim() || ''
  return s.length >= 16 ? s : null
}

/** Same HMAC token shape as BR, Pavilion and AF, signed with rcgWarpSecret(). */
export function verifyStaffWarpToken(raw: string, env: Env = process.env, now = Date.now()): StaffWarpPayload | null {
  const secret = rcgWarpSecret(env)
  if (!secret) return null
  const dot = raw.lastIndexOf('.')
  if (dot <= 0) return null
  const body = raw.slice(0, dot)
  const a = Buffer.from(raw.slice(dot + 1))
  const b = Buffer.from(createHmac('sha256', secret).update(body).digest('base64url'))
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as StaffWarpPayload
    if (p?.v !== 1 || !p.exp || p.exp < now || !p.email?.includes('@') || !p.host) return null
    return { v: 1, email: p.email.trim().toLowerCase(), organizationId: String(p.organizationId || ''), host: p.host.trim().toLowerCase(), exp: p.exp }
  } catch {
    return null
  }
}

export function warpHostMatches(payloadHost: string, reqHost: string): boolean {
  const a = payloadHost.toLowerCase()
  const b = reqHost.toLowerCase()
  return a === b || `www.${a}` === b || a === `www.${b}`
}
