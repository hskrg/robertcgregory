import type { NextRequest } from 'next/server'
import { rcgQuery } from '@/lib/staff/data/db'
import { rcgBlogWriteCron } from '@/lib/staff/blog-auto'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export const maxDuration = 300

/** PLAT-1102 B5: the RCG Blog desk's write cron (lib/staff/blog-auto.ts). Bearer $CRON_SECRET. */
export function GET(req: NextRequest) {
  return rcgBlogWriteCron(req, process.env, rcgQuery())
}
