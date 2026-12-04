/**
 * The competitors watchlist rules (PLAT-871 line 10), with no server import, so the page form and
 * the API share one list of platforms and one set of limits.
 */
export const COMPETITOR_PLATFORMS = ['linkedin', 'facebook', 'instagram', 'tiktok', 'youtube', 'x', 'other'] as const
export type CompetitorPlatform = (typeof COMPETITOR_PLATFORMS)[number]
export const COMPETITOR_PLATFORM_LABEL: Record<CompetitorPlatform, string> = {
  linkedin: 'LinkedIn',
  facebook: 'Facebook',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  x: 'X',
  other: 'Other',
}
export const COMPETITOR_HANDLE_MAX = 120
export const COMPETITOR_NOTES_MAX = 2000

export type Competitor = { id: string; platform: CompetitorPlatform; handle: string; notes: string; addedBy: string; createdAt: string; updatedAt: string }

export type CompetitorInput = { platform: CompetitorPlatform; handle: string; notes: string }

/** Cleans what the form sent. Returns the reason it cannot be saved, in plain words. */
export function parseCompetitor(body: { platform?: unknown; handle?: unknown; notes?: unknown }): CompetitorInput | { error: string } {
  const platform = String(body.platform ?? '').trim().toLowerCase()
  if (!(COMPETITOR_PLATFORMS as readonly string[]).includes(platform)) return { error: 'Pick a platform from the list.' }
  const handle = String(body.handle ?? '').replace(/\s+/g, ' ').trim()
  if (!handle) return { error: 'Type the account handle or page name.' }
  if (handle.length > COMPETITOR_HANDLE_MAX) return { error: `The handle is too long (${COMPETITOR_HANDLE_MAX} characters at most).` }
  if (/[<>]/.test(handle)) return { error: 'The handle cannot contain < or >.' }
  const notes = String(body.notes ?? '').trim()
  if (notes.length > COMPETITOR_NOTES_MAX) return { error: `The notes are too long (${COMPETITOR_NOTES_MAX} characters at most).` }
  return { platform: platform as CompetitorPlatform, handle, notes }
}
