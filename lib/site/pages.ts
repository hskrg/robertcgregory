/**
 * PLAT-553: the public pages on robertcgregory.com. One list feeds metadata, canonicals, the
 * header nav and the sitemap, so a new page cannot miss any of them.
 */
import type { Metadata } from 'next'
import type { BlogPost } from '@hskrg/blog-staff'
import type { PlatformCategory } from './platforms'

export const SITE_ORIGIN = 'https://robertcgregory.com'

export type HubPage = {
  path: '/platforms' | '/ai-jobs' | '/ugc' | '/about'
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
  aiJobs: {
    path: '/ai-jobs',
    title: 'AI Data-Training Roles',
    h1: 'AI data-training project roles',
    description:
      'What AI data-training and annotation roles are, how screening works, and what to expect: project work for weeks or months, with hours that vary.',
    nav: 'AI roles',
  },
  ugc: {
    path: '/ugc',
    title: 'UGC Creator Work',
    h1: 'UGC creator work',
    description:
      'How UGC creator apps work, how to read a brief, and a simple portfolio checklist, from Rob Gregory documenting his own start in paid creator work.',
    nav: 'UGC',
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

/** Header links, in order. /roles (PLAT-576) and /blog sit between the hubs and About. */
export const NAV_LINKS: { href: string; label: string }[] = [
  { href: HUB_PAGES.stack.path, label: HUB_PAGES.stack.nav },
  { href: HUB_PAGES.aiJobs.path, label: HUB_PAGES.aiJobs.nav },
  { href: HUB_PAGES.ugc.path, label: HUB_PAGES.ugc.nav },
  { href: '/roles', label: 'Roles' },
  { href: '/blog', label: 'Blog' },
  { href: HUB_PAGES.about.path, label: HUB_PAGES.about.nav },
]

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
