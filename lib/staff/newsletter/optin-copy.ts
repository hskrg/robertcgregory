/**
 * The words and source keys of the public "Get my updates" sign-up (PLAT-871). No server imports,
 * so the form (a client component) and the route share one copy: the consent text stored with a
 * row is exactly the text the person saw.
 */

/** Where the form sits. The key is stored as source and opt_in_source; the label is for the desk. */
export const OPTIN_SOURCES = {
  site_footer: 'Site footer',
  blog_index: 'Blog page',
  blog_post: 'Blog post',
} as const
export type OptInSource = keyof typeof OPTIN_SOURCES
export const isOptInSource = (v: unknown): v is OptInSource => typeof v === 'string' && Object.hasOwn(OPTIN_SOURCES, v)

/** A stored source as plain words for the desk (CSV imports and unknown keys included). */
export function optInSourceLabel(source: string): string {
  if (isOptInSource(source)) return OPTIN_SOURCES[source]
  if (source === 'csv_import') return 'CSV import'
  return source ? source.replace(/_/g, ' ') : 'Unknown'
}

/** Shown under the button and stored with the row, word for word. */
export const OPTIN_CONSENT_TEXT = 'Sign up and I will email you my updates: new guides and what I learn doing this work. No spam. Every email has a link to unsubscribe.'
export const OPTIN_CONSENT_TYPE = 'express'
export const OPTIN_THANKS = 'Thanks. You are on my list. I will email you when I have something useful.'
