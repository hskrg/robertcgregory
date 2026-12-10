/**
 * PLAT-1097: the board path for the SEO change cards (the seo-apply and seo-pr-lane crons). The same sink as the
 * PLAT-1068 stop card (lib/staff/seo/production.ts): the shared board-notify sink onto the "Notifications: RCG" card,
 * one line per card id. The id is the card's marker (stable per site, ticket and kind), so a repeat joins its line.
 * No board key (preview, dev) or a test: log and file nothing. Swappable for tests (seoChangeCardDeps.file).
 */
import type { SeoChangeCard } from './auto-apply'

export const seoChangeCardDeps: { file: (card: SeoChangeCard) => Promise<unknown> } = {
  file: async (card) => {
    const inTest = Boolean(process.env.NODE_TEST_CONTEXT) || process.env.NODE_ENV === 'test'
    if (inTest || !process.env.HSKRG_AGENT_API_KEY?.trim()) {
      console.warn('[seo-change] board card not filed (no board key here):', card.id)
      return null
    }
    const { createBoardAlertSink } = await import('@hskrg/social/server')
    const { SITE_ORIGIN } = await import('@/lib/site/pages')
    const { RCG_BOARD_BRAND, RCG_BOARD_LABEL } = await import('@/lib/ops/board-notify-init')
    const sink = createBoardAlertSink({ staffOrigin: SITE_ORIGIN })
    return sink({ brand: RCG_BOARD_BRAND, brandLabel: RCG_BOARD_LABEL, id: card.id, source: 'seo', desk: 'SEO', severity: card.severity, title: card.title, href: card.href })
  },
}
