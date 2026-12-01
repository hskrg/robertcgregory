#!/usr/bin/env node
/**
 * PLAT-654: put back the caption that the PLAT-650 title step cut to 70 characters on one RCG
 * YouTube Short (Sun Nov 29, 10:54 PM ET, "Interviews can make your stomach drop..."), and set its
 * YouTube title (the first sentence) when the title field exists.
 *
 * The caption comes from the post's preflight_fix event when it holds the before value
 * (meta_json.before.caption), otherwise from the original text recorded on the PLAT-654 card.
 *
 * Dry run by default: reads the row and its events and prints the before and after. Nothing is
 * written without --apply. With --apply it updates only that one row, through rcg.social_posts (the
 * view RCG Staff writes), and only while its caption is still the one printed (a person's edit wins).
 * The status, schedule, media and approval are not touched.
 *
 *   doppler run -p hskrg -c prd -- node scripts/plat-654-restore-caption.mjs            # dry run
 *   doppler run -p hskrg -c prd -- node scripts/plat-654-restore-caption.mjs --apply    # write
 *   ... --id sp_...   pick the row by id when the search finds more than one
 *
 * Needs DATABASE_URL (the platform database) and this repo's node_modules (npm ci).
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/** The original caption, from the page before the fix (PLAT-654 card). */
export const CARD_CAPTION = [
  'Interviews can make your stomach drop. Some projects start with an AI interview. Find a quiet place, follow the prompts, and answer in your own words. That is you, using your judgment. I cannot influence hiring. Notes: robertcgregory.com',
  '',
  '#AITraining #RemoteWork #InterviewTips #Freelance #CareerTips',
  '',
  "I'm an independent micro1/Mercor referral partner and may earn a referral bonus.",
].join('\n')

export const CAPTION_START = 'Interviews can make your stomach drop.'
/** Sun Nov 29 2026, 10:54 PM America/New_York, with an hour either side. */
export const WINDOW = { from: '2026-11-30T02:54:00.000Z', to: '2026-11-30T04:54:00.000Z' }

/** Read-only: the candidate rows (YouTube, in the window, caption starting with the first sentence). */
export function selectSql() {
  return `select id, network, format, status, scheduled_at, caption, published_at, to_jsonb(p) ? 'title' as has_title, coalesce(to_jsonb(p)->>'title', '') as title
            from rcg.social_posts p
           where network = 'youtube' and scheduled_at between $1::timestamptz and $2::timestamptz
             and caption like 'Interviews can make your stomach drop%'
           order by scheduled_at`
}

export const EVENTS_SQL = `select action, actor, note, meta_json, created_at from rcg.social_post_events
  where post_id = $1 and action = 'preflight_fix' order by created_at asc`

/** The before caption a preflight_fix event recorded (PLAT-654 events carry meta_json.before), or ''. */
export function eventCaption(events) {
  for (const e of events) {
    let meta = e.meta_json
    if (typeof meta === 'string') {
      try {
        meta = JSON.parse(meta || '{}')
      } catch {
        meta = {}
      }
    }
    const c = meta && meta.before && typeof meta.before.caption === 'string' ? meta.before.caption : ''
    if (c.trim()) return c
  }
  return ''
}

/**
 * The restore plan for one row: { ok, reason } when it must stop, else the before and after.
 * `titleFrom` is @hskrg/social youtubeTitleFromCaption.
 */
export function planRestore(row, events, titleFrom) {
  if (!row) return { ok: false, reason: 'No matching RCG YouTube post was found.' }
  if (row.published_at) return { ok: false, reason: 'That post is already published; it is not changed here.' }
  const fromEvent = eventCaption(events)
  const caption = fromEvent || CARD_CAPTION
  const source = fromEvent ? 'preflight_fix event (meta_json.before.caption)' : 'PLAT-654 card (the page before the fix)'
  if (!String(row.caption || '').startsWith(CAPTION_START)) return { ok: false, reason: 'The stored caption does not start with the damaged post\'s first sentence.' }
  if (caption === row.caption) return { ok: false, reason: 'The caption is already the original. Nothing to do.', already: true }
  const title = titleFrom(caption, 70)
  const titleChange = row.has_title ? (String(row.title || '') ? null : title) : null
  return {
    ok: true,
    id: String(row.id),
    source,
    before: { caption: String(row.caption || ''), title: String(row.title || '') },
    after: { caption, title: titleChange ?? String(row.title || '') },
    setTitle: titleChange !== null,
    titleFieldMissing: !row.has_title,
    suggestedTitle: title,
    eventNotes: events.map((e) => String(e.note || '')).filter(Boolean),
  }
}

/** The one write (with --apply): the caption (and the title when the field exists and is empty). */
export function updateSql(plan) {
  return plan.setTitle
    ? {
        text: `update rcg.social_posts set caption = $2, title = $3, updated_at = now()
                where id = $1 and published_at is null and caption = $4 and coalesce(title, '') = '' returning id`,
        params: [plan.id, plan.after.caption, plan.after.title, plan.before.caption],
      }
    : {
        text: `update rcg.social_posts set caption = $2, updated_at = now()
                where id = $1 and published_at is null and caption = $3 returning id`,
        params: [plan.id, plan.after.caption, plan.before.caption],
      }
}

export function describePlan(plan) {
  const out = []
  if (!plan.ok) return [`Stop: ${plan.reason}`]
  out.push(`Post ${plan.id}`)
  out.push(`Source of the original caption: ${plan.source}`)
  if (plan.eventNotes.length) out.push(`preflight_fix events: ${plan.eventNotes.join(' | ')}`)
  out.push(`BEFORE caption (${plan.before.caption.length} chars):`, indent(plan.before.caption))
  out.push(`AFTER caption (${plan.after.caption.length} chars):`, indent(plan.after.caption))
  if (plan.setTitle) out.push(`Title: "${plan.before.title}" -> "${plan.after.title}" (${plan.after.title.length} chars)`)
  else if (plan.titleFieldMissing) {
    out.push(`Title: the title field is not in rcg.social_posts yet (db/plat-654-social-post-title.sql). After that migration, Run preflight again sets "${plan.suggestedTitle}" (${plan.suggestedTitle.length} chars).`)
  } else out.push(`Title: kept "${plan.before.title}"`)
  return out
}

const indent = (t) => t.split('\n').map((l) => `    | ${l}`).join('\n')

function arg(name) {
  const i = process.argv.indexOf(name)
  return i >= 0 ? process.argv[i + 1] : undefined
}

async function main() {
  const apply = process.argv.includes('--apply')
  const id = arg('--id')
  const url = process.env.DATABASE_URL?.trim()
  if (!url) throw new Error('DATABASE_URL is required (the platform database).')
  const { default: pg } = await import('pg')
  const { youtubeTitleFromCaption } = await import('@hskrg/social')
  const client = new pg.Client({ connectionString: url })
  await client.connect()
  try {
    let rows = (await client.query(selectSql(), [WINDOW.from, WINDOW.to])).rows
    if (id) rows = rows.filter((r) => String(r.id) === id)
    console.log('PLAT-654 caption restore (RCG YouTube Short, Sun Nov 29 10:54 PM ET)')
    console.log(`  matching rows: ${rows.length}${rows.length ? ` (${rows.map((r) => `${r.id} ${r.status} ${new Date(r.scheduled_at).toISOString()}`).join('; ')})` : ''}`)
    if (rows.length > 1) throw new Error('More than one row matches. Run again with --id <one of the ids above>.')
    const row = rows[0] || null
    const events = row ? (await client.query(EVENTS_SQL, [row.id])).rows : []
    const plan = planRestore(row, events, youtubeTitleFromCaption)
    for (const line of describePlan(plan)) console.log(line)
    if (!plan.ok) return
    if (!apply) {
      console.error('\nDry run: nothing written. Apply with: doppler run -p hskrg -c prd -- node scripts/plat-654-restore-caption.mjs --apply')
      return
    }
    const u = updateSql(plan)
    const r = await client.query(u.text, u.params)
    console.log(r.rowCount === 1 ? 'Applied: 1 row updated.' : 'Not applied: the row changed since it was read (0 rows). Run the dry run again.')
  } finally {
    await client.end()
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err instanceof Error ? err.message : err)
    process.exit(1)
  })
}
