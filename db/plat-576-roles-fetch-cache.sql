-- PLAT-576 (follow-up, Rob's 12/1 sync decision): a per-role page cache for the roles sync, so an
-- unchanged job page is never read again.
--
-- DO NOT RUN without Rob's yes. Run once, as the platform database owner, on the platform Postgres,
-- after db/plat-576-referral-roles.sql:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -f db/plat-576-roles-fetch-cache.sql
-- Preview first (local only: applies both PLAT-576 files in one transaction, lists the new columns,
-- tries rows the checks must refuse, and ROLLS BACK):
--   node scripts/plat-576-roles-dry-run.mjs postgres://...local...
-- Until it runs the sync still works: it reads new roles and approved roles' pages each run
-- (robots.txt honored, 1 request per second per host, 25 pages per run), it just cannot skip
-- unchanged pages.
--
-- What it changes: five new columns on staff_referral_roles, all with safe defaults, so existing
-- rows are untouched (empty cache = "read once, then cache"). No new table, no rights change
-- (rcg_staff already has select, insert and update on the table). Nothing is deleted.
--   source_lastmod        the sitemap <lastmod> when the page was last read ('' when none)
--   source_etag           the page's ETag (sent back as If-None-Match)
--   source_last_modified  the page's Last-Modified (sent back as If-Modified-Since)
--   source_hash           sha256 hex of the page's JobPosting facts
--   source_fetched_at     when the page was last read or answered 304

begin;

alter table public.staff_referral_roles
  add column if not exists source_lastmod text not null default ''
    constraint staff_referral_roles_source_lastmod_check check (length(source_lastmod) <= 64),
  add column if not exists source_etag text not null default ''
    constraint staff_referral_roles_source_etag_check check (length(source_etag) <= 512),
  add column if not exists source_last_modified text not null default ''
    constraint staff_referral_roles_source_last_modified_check check (length(source_last_modified) <= 128),
  add column if not exists source_hash text not null default ''
    constraint staff_referral_roles_source_hash_check check (source_hash = '' or source_hash ~ '^[0-9a-f]{64}$'),
  add column if not exists source_fetched_at timestamptz;

commit;
