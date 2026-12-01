/**
 * PLAT-677: after a roles sync or a Staff approve, archive or save, refresh the public pages that
 * list roles. They follow the PLAT-669 slug: /find-projects (never the old /roles), plus the
 * sitemap and llms files. The pages are read per request today, so this is a safety net for any
 * cache in front of them. A revalidate failure never fails the Staff action.
 */
import { revalidatePath } from 'next/cache'
import { FIND_PROJECTS_PATH } from '@/lib/site/pages'

export const PUBLIC_ROLE_PATHS: readonly string[] = [FIND_PROJECTS_PATH, '/sitemap.xml', '/llms.txt', '/llms-full.txt']

export type Revalidate = (path: string) => void

export function revalidatePublicRoles(revalidate: Revalidate = revalidatePath): string[] {
  const done: string[] = []
  for (const path of PUBLIC_ROLE_PATHS) {
    try {
      revalidate(path)
      done.push(path)
    } catch (err) {
      console.warn('[roles] revalidate skipped', path, err instanceof Error ? err.message : err)
    }
  }
  return done
}
