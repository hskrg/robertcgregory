/**
 * RCG Staff is owners only (PLAT-577): Rob plus the Grok browser QA account. The list comes from
 * RCG_STAFF_OWNERS (comma or space separated emails). An empty list lets nobody in.
 */
type Env = Record<string, string | undefined>

export function staffOwners(env: Env = process.env): Set<string> {
  return new Set(
    String(env.RCG_STAFF_OWNERS || '')
      .split(/[\s,]+/)
      .map((e) => e.trim().toLowerCase())
      .filter((e) => e.includes('@')),
  )
}

export function isStaffOwner(email: string | null | undefined, env: Env = process.env): boolean {
  const e = String(email || '').trim().toLowerCase()
  return Boolean(e) && staffOwners(env).has(e)
}
