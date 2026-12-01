/** Types for scripts/plat-654-restore-caption.mjs (PLAT-654), used by its test. */
export type RestoreRow = { id: string; caption: string; published_at: string | null; has_title?: boolean; title?: string } | null
export type RestoreEvent = { action?: string; note?: string; meta_json?: unknown }
export type RestorePlan = {
  ok: boolean
  reason?: string
  already?: boolean
  id: string
  source: string
  before: { caption: string; title: string }
  after: { caption: string; title: string }
  setTitle: boolean
  titleFieldMissing: boolean
  suggestedTitle: string
  eventNotes: string[]
}
export const CARD_CAPTION: string
export const CAPTION_START: string
export const WINDOW: { from: string; to: string }
export const EVENTS_SQL: string
export function selectSql(): string
export function eventCaption(events: RestoreEvent[]): string
export function planRestore(row: RestoreRow, events: RestoreEvent[], titleFrom: (caption: string, max?: number) => string): RestorePlan
export function updateSql(plan: RestorePlan): { text: string; params: unknown[] }
export function describePlan(plan: RestorePlan): string[]
