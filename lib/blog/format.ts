/** "December 1, 2026" from a YYYY-MM-DD (or ISO) day. Kept apart from the DB reads so views can use it. */
export function formatPostDate(day: string): string {
  const d = new Date(`${day.slice(0, 10)}T12:00:00Z`)
  if (Number.isNaN(d.getTime())) return day
  return new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(d)
}
