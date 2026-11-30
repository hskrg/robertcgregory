/**
 * Pool desk actions for RCG Staff (PLAT-577 R3): the hskrg.com Pool tab's routes (PLAT-537) moved
 * here, on the rcg_staff role. Same rules: the server classifies every address (format, public
 * source URL, free MX; never paid), reads the rows to verify from the pool itself (never from the
 * request), and writes one desk log note per add or save. Never sends mail.
 */
import { randomUUID } from 'node:crypto'
import {
  MAX_CONTACT_ROWS,
  MAX_VERIFY_ROWS,
  classifyContact,
  discoverAndVerify,
  filterProspects,
  parseContactsCsv,
  persistVerifyResults,
  poolCounts,
  poolCsvFiles,
  robPoolContactsDeskInput,
  statusCounts,
  toDiscoveryRows,
  validateContact,
  writeContact,
  type ContactEntry,
  type ContactLineError,
  type PoolFilters,
} from '@hskrg/rcg'
import { listPool } from './pool'
import { recordRcgDeskEvent } from './desk-log'
import type { Query } from './query'

type HasMx = (email: string) => Promise<boolean>

export async function poolView(q: Query, filters: PoolFilters, exportCsv: boolean) {
  const { prospects, suppressed } = await listPool(q)
  const sup = new Set(suppressed)
  const rows = filterProspects(prospects, filters)
  return { prospects: rows, suppressed, counts: poolCounts(rows, sup), files: exportCsv ? poolCsvFiles(rows, sup) : undefined }
}

/** Body { csv } (header row) or { rows }. Returns null when the body has neither. */
export function contactsFromBody(body: { csv?: unknown; rows?: unknown }): { entries: ContactEntry[]; errors: ContactLineError[] } | null {
  if (typeof body.csv === 'string') return parseContactsCsv(body.csv)
  if (!Array.isArray(body.rows)) return null
  const entries: ContactEntry[] = []
  const errors: ContactLineError[] = []
  body.rows.slice(0, MAX_CONTACT_ROWS).forEach((r, i) => {
    const v = validateContact((r ?? {}) as Partial<ContactEntry>)
    if (v.ok) entries.push(v.entry)
    else errors.push({ line: i + 1, error: v.error })
  })
  return { entries, errors }
}

export async function addContacts(q: Query, actor: string, entries: ContactEntry[], errors: ContactLineError[], hasMx: HasMx) {
  const results = []
  for (const e of entries) results.push(await writeContact(q, e, await classifyContact(e, hasMx), `rp_${randomUUID()}`))
  const saved = results.filter((r) => r.id)
  await recordRcgDeskEvent(
    q,
    robPoolContactsDeskInput({
      actor,
      kind: 'add',
      counts: statusCounts(saved.map((r) => r.status)),
      ids: saved.map((r) => r.id!),
      errors: errors.length + results.length - saved.length,
    }),
  )
  return { results, errors }
}

export async function verifyContacts(q: Query, actor: string, idList: unknown, persist: boolean, hasMx: HasMx) {
  const ids = new Set(Array.isArray(idList) ? idList.map(String).slice(0, MAX_VERIFY_ROWS) : [])
  const { prospects } = await listPool(q)
  const { rows, skipped } = toDiscoveryRows(prospects.filter((p) => ids.has(p.id)))
  const results = await discoverAndVerify(rows, { hasMx, verify: null })
  if (!persist) return { dryRun: true, results, skipped: skipped.map((p) => p.id) }
  const saved = await persistVerifyResults(q, results)
  const ok = saved.filter((s) => s.status)
  await recordRcgDeskEvent(
    q,
    robPoolContactsDeskInput({
      actor,
      kind: 'verify',
      counts: statusCounts(ok.map((s) => s.status!)),
      ids: ok.map((s) => s.id),
      errors: saved.filter((s) => s.error).length,
    }),
  )
  return { dryRun: false, results, saved, skipped: skipped.map((p) => p.id) }
}
