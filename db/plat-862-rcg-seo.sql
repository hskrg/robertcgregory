-- PLAT-862: RCG Staff SEO desk (robertcgregory.com). One row for the one RCG workspace.
--
-- What it adds: one new table, rcg.seo_workspace, and rights on it for rcg_staff.
--   - select, insert, update only. No DELETE (rcg_staff never has it): "Disconnect" clears the
--     Google columns with an UPDATE and keeps the row.
--   - creds_enc holds the Search Console refresh token, sealed by the app with AES-256-GCM
--     (RCG_SEO_TOKEN_KEY) before it is written. The database never sees the token itself.
--   - Everything else is what the desk measured or pulled: the Search Console snapshot, the health
--     run, the last crawl, the fix tickets, the last PageSpeed sample and the desk's own lists.
--
-- Nothing else changes: no existing table, view, row or role is touched, and nothing is dropped.
-- Safe to run twice (if not exists; grant is idempotent).
--
-- Run once on the platform database as the owner, after the dry run
-- (node scripts/plat-862-seo-dry-run.mjs postgres://localhost/...) and Rob's yes:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f db/plat-862-rcg-seo.sql
-- Check afterwards:
--   select column_name from information_schema.columns
--    where table_schema = 'rcg' and table_name = 'seo_workspace' order by ordinal_position;
--   select has_table_privilege('rcg_staff', 'rcg.seo_workspace', 'select, insert, update') as can_write,
--          has_table_privilege('rcg_staff', 'rcg.seo_workspace', 'delete') as can_delete;

create table if not exists rcg.seo_workspace (
  workspace_id text primary key check (workspace_id = 'rob-referrals'),
  google_email text,
  creds_enc text,
  site_url text,
  sites jsonb not null default '[]'::jsonb,
  ga4_property_id text,
  connected_by text,
  connected_at timestamptz,
  snapshot jsonb,
  health jsonb,
  audit_overview jsonb,
  audit_report jsonb,
  engine jsonb,
  psi jsonb,
  desk jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table rcg.seo_workspace is 'PLAT-862: RCG Staff SEO desk state for robertcgregory.com (one row, workspace rob-referrals).';
comment on column rcg.seo_workspace.creds_enc is 'Search Console refresh token, AES-256-GCM sealed by the app. Null = not connected.';

grant select, insert, update on rcg.seo_workspace to rcg_staff;
