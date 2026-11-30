/**
 * The injected query function for RCG data (PLAT-577 R2). Same shape @hskrg/rcg's pool contacts
 * SQL takes (writeContact / persistVerifyResults), so package SQL and RCG reads share one binding.
 */
import type { writeContact } from '@hskrg/rcg'

export type Query = Parameters<typeof writeContact>[0]
export type Row = Record<string, unknown>

/** Every RCG row lives in this workspace. Shared tables are reached through rcg.* views scoped to it. */
export const RCG_WORKSPACE = 'rob-referrals'

export const str = (v: unknown) => (v == null ? '' : String(v))
export const iso = (v: unknown) => (v ? new Date(str(v)).toISOString() : null)
