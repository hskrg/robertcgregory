/**
 * PLAT-553: the public pages on robertcgregory.com. One list feeds metadata, canonicals, the
 * header nav and the sitemap, so a new page cannot miss any of them.
 */
import type { Metadata } from 'next'
import type { BlogPost } from '@hskrg/blog-staff'
import type { PlatformCategory } from './platforms'

export const SITE_ORIGIN = 'https://robertcgregory.com'

export type HubPage = {
  path: '/platforms' | '/ai-training' | '/ugc-work' | '/about'
  /** <title>, before the " · Rob Gregory" template. */
  title: string
  h1: string
  description: string
  nav: string
}

export const HUB_PAGES = {
  stack: {
    path: '/platforms',
    title: 'Platforms I Use',
    // PLAT-647: "Platforms". Rob 12/1: the URL is /platforms; /stack 308-redirects here.
    h1: 'Platforms',
    description:
      'The AI data-training and UGC creator platforms Rob Gregory uses, with plain notes on each and every referral link clearly marked.',
    nav: 'Platforms',
  },
  // PLAT-670: /ai-jobs moved here (308). No "jobs" wording in the title, H1 or description.
  aiTraining: {
    path: '/ai-training',
    title: 'AI Training Work',
    h1: 'AI training work',
    description:
      'What AI data-training and annotation project work is, how screening works, and what to expect: projects run for weeks or months, with hours that vary.',
    // PLAT-681/686: nav labels match the slugs (Rob 12/1), so the nav says "AI training". The H1 is unchanged.
    nav: 'AI training',
  },
  // PLAT-686 (Rob 12/1): /ugc moved to /ugc-work (308, lib/site/redirects.ts) and the label is "UGC work".
  ugc: {
    path: '/ugc-work',
    title: 'UGC Work',
    h1: 'UGC work',
    description:
      'How UGC creator apps work, how to read a brief, and a simple portfolio checklist, from Rob Gregory documenting his own start in paid UGC work.',
    nav: 'UGC work',
  },
  about: {
    path: '/about',
    title: 'About',
    h1: 'About Rob Gregory',
    description:
      'Rob Gregory: ten plus years at GoDaddy and Media Temple, now founder of HSKRG and Business Rocket. How he picks platforms, and his referral disclosure.',
    nav: 'About',
  },
} as const satisfies Record<string, HubPage>

/** PLAT-669: the public project board (was /roles; /roles and /roles/* 308 here). */
export const FIND_PROJECTS_PATH = '/find-projects'

export type NavLink = { href: string; label: string }

/** PLAT-667: the approved 6-item nav, in order (Rob, 12/1). Blog shows only once a post is live. */
export const NAV_LINKS: readonly NavLink[] = [
  { href: HUB_PAGES.aiTraining.path, label: HUB_PAGES.aiTraining.nav },
  { href: HUB_PAGES.ugc.path, label: HUB_PAGES.ugc.nav },
  { href: FIND_PROJECTS_PATH, label: 'Find projects' },
  { href: HUB_PAGES.stack.path, label: HUB_PAGES.stack.nav },
  { href: '/blog', label: 'Blog' },
  { href: HUB_PAGES.about.path, label: HUB_PAGES.about.nav },
]

/** Header links for a page. /blog stays reachable but is hidden from the nav until a post is live. */
export function navLinks(blogLive: boolean): NavLink[] {
  return NAV_LINKS.filter((l) => blogLive || l.href !== '/blog')
}

/**
 * PLAT-681: the footer lists all six pages. Blog is always listed here, even before the first post,
 * so /blog stays reachable while it is hidden from the header nav (PLAT-682). Full disclosure and
 * Contact sit in their own footer blocks.
 */
export function footerLinks(): NavLink[] {
  return [...NAV_LINKS]
}

/** PLAT-681: public contact. The phone number stays on home (PLAT-680); the footer carries email. */
export const CONTACT_EMAIL = 'rob@robertcgregory.com'

/** Header and footer input every public page passes down. */
/** `signup: false` leaves the footer's sign-up out on a page that already shows one (the blog). */
export type ChromeProps = { blogLive?: boolean; signup?: boolean }

export function absoluteUrl(path: string): string {
  return path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`
}

/** Title, description, canonical and Open Graph for a hub page. */
export function hubMetadata(page: HubPage): Metadata {
  const url = absoluteUrl(page.path)
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, siteName: 'Rob Gregory', title: page.title, description: page.description, images: [{ url: '/og.png', width: 1024, height: 1024, alt: 'RG crest' }] },
  }
}

/**
 * Which hub a blog post belongs to: its pillar, else its category, else its title and search
 * phrase. Null when it fits neither (it still lists on /blog).
 */
export function postPillar(post: Pick<BlogPost, 'pillar' | 'category' | 'title' | 'targetQuery'>): PlatformCategory | null {
  for (const raw of [post.pillar, post.category, `${post.title} ${post.targetQuery || ''}`]) {
    const text = String(raw || '').toLowerCase()
    if (!text.trim()) continue
    if (/\bugc\b|creator|user[- ]generated/.test(text)) return 'ugc'
    if (/\bai\b|ai-jobs|data[- ]?training|annotation|rlhf|micro1|mercor/.test(text)) return 'ai-jobs'
  }
  return null
}
