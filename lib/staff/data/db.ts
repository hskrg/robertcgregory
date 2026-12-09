/**
 * RCG Staff's database binding (PLAT-577 R2): the rcg_staff role on the platform Postgres, from
 * RCG_DATABASE_URL. Unset means no data: every desk stays "Connecting soon".
 * The role only sees RCG rows (db/rcg_staff_role.sql); queries are scoped again in code.
 */
import { Pool } from 'pg'
import type { Query } from './query'

type Env = Record<string, string | undefined>

let pool: Pool | null = null
let poolUrl = ''

export function rcgDbConfigured(env: Env = process.env): boolean {
  return Boolean(env.RCG_DATABASE_URL?.trim())
}

/** The injected query function, or null when RCG_DATABASE_URL is unset. */
export function rcgQuery(env: Env = process.env): Query | null {
  const url = env.RCG_DATABASE_URL?.trim() || ''
  if (!url) return null
  if (!pool || poolUrl !== url) {
    void pool?.end().catch(() => {})
    pool = new Pool({ connectionString: url, max: 3, application_name: 'rcg-staff', idleTimeoutMillis: 10_000 })
    poolUrl = url
  }
  const p = pool
  return async (text, params = []) => p.query(text, params) as unknown as { rows: Record<string, unknown>[] }
}

/** Close the shared pool (tests, so a run on a throwaway database can drop it and exit). */
export async function endRcgPool(): Promise<void> {
  const p = pool
  pool = null
  poolUrl = ''
  await p?.end().catch(() => {})
}
