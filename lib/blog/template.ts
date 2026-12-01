/**
 * PLAT-682: the robertcgregory.com blog template, on the same structure as the brand blogs
 * (Business Rocket and Pavilion): index = hero, featured post, post grid, Blog + ItemList JSON-LD;
 * post = header (back link, category, date, updated, read time, byline, H1, excerpt, image), body,
 * author box, next links, BlogPosting + BreadcrumbList + FAQPage JSON-LD. Markdown goes through the
 * shared @hskrg/blog-staff renderer and the JSON-LD through the shared @hskrg/seo builders, so fixes
 * there carry over. Only the cream editorial skin is local.
 */
import { breadcrumbListJsonLd, faqPageJsonLd } from '@hskrg/seo'
import { renderBlogMarkdown } from '@hskrg/blog-staff/render'
import type { BlogPost } from '@hskrg/blog-staff'
import { REFERRAL_LINK_NOTE } from '@/lib/site/copy'
import { GO_ALLOWED_HOSTS } from '@/lib/site/go-links'
import { SITE_ORIGIN, absoluteUrl } from '@/lib/site/pages'

type IndexPost = Pick<BlogPost, 'slug' | 'title'>
type FullPost = Pick<BlogPost, 'slug' | 'title' | 'date' | 'dateModified' | 'excerpt' | 'seoDescription' | 'featuredImage' | 'faq'> & {
  publishedAt?: string | null
}

const AUTHOR = { '@type': 'Person', '@id': `${SITE_ORIGIN}/#person`, name: 'Rob Gregory', url: absoluteUrl('/about') }

export const BLOG_DESCRIPTION =
  'Rob Gregory on AI data-training and UGC project work: what the roles are, how screening works, and what to expect.'

/** Blog + ItemList for /blog (the Business Rocket index pattern). */
export function blogIndexJsonLd(posts: readonly IndexPost[]): Record<string, unknown>[] {
  const url = absoluteUrl('/blog')
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': `${url}#blog`,
      name: 'Rob Gregory Blog',
      description: BLOG_DESCRIPTION,
      url,
      author: AUTHOR,
      publisher: { '@id': `${SITE_ORIGIN}/#person` },
      inLanguage: 'en',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      '@id': `${url}#itemlist`,
      itemListOrder: 'https://schema.org/ItemListOrderDescending',
      numberOfItems: posts.length,
      itemListElement: posts.map((p, i) => {
        const href = absoluteUrl(`/blog/${p.slug}`)
        return { '@type': 'ListItem', position: i + 1, url: href, name: p.title, item: { '@type': 'WebPage', '@id': href, url: href, name: p.title } }
      }),
    },
  ]
}

/** BlogPosting, BreadcrumbList and (when the post has one) FAQPage for /blog/{slug}. */
export function blogPostJsonLd(post: FullPost): Record<string, unknown>[] {
  const url = absoluteUrl(`/blog/${post.slug}`)
  const out: (Record<string, unknown> | null)[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.seoDescription || post.excerpt,
      datePublished: post.publishedAt || post.date,
      ...(post.dateModified ? { dateModified: post.dateModified } : {}),
      mainEntityOfPage: url,
      url,
      author: AUTHOR,
      publisher: { '@id': `${SITE_ORIGIN}/#person` },
      isPartOf: { '@id': `${absoluteUrl('/blog')}#blog` },
      ...(post.featuredImage ? { image: post.featuredImage } : {}),
    },
    breadcrumbListJsonLd(
      [
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: post.title, path: `/blog/${post.slug}` },
      ],
      SITE_ORIGIN,
    ),
    post.faq?.length ? faqPageJsonLd(post.faq.map((f) => ({ q: f.question, a: f.answer })), url) : null,
  ]
  return out.filter((x): x is Record<string, unknown> => Boolean(x))
}

/** A referral link: a /go/ path on this site, or a link straight to a referral host. */
export function isReferralHref(href: string): boolean {
  const h = href.replace(/&amp;/g, '&')
  if (h.startsWith('/go/')) return true
  try {
    const u = new URL(h)
    if (/^(www\.)?robertcgregory\.com$/.test(u.hostname) && u.pathname.startsWith('/go/')) return true
    return (GO_ALLOWED_HOSTS as readonly string[]).includes(u.hostname)
  } catch {
    return false
  }
}

/**
 * PLAT-682: every referral link in a post gets rel="sponsored nofollow" and the same short note
 * right after it as the cards use, so the disclosure always sits next to the link.
 */
export function markReferralLinks(html: string): string {
  return html.replace(/<a\b([^>]*)\bhref="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/g, (whole, pre: string, href: string, post: string, inner: string) => {
    if (!isReferralHref(href)) return whole
    const attrs = `${pre}href="${href}"${post}`.replace(/\srel="[^"]*"/g, '')
    return `<a${attrs} rel="sponsored nofollow">${inner}</a> <span class="inline-disclosure">(${REFERRAL_LINK_NOTE})</span>`
  })
}

/** Post body HTML: the shared renderer, then the referral notes. */
export function renderPostBody(markdown: string): string {
  return markReferralLinks(renderBlogMarkdown(markdown))
}
