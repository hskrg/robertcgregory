-- PLAT-554: RCG Staff writes Brand kit version snapshots (the audit trail every brand's kit keeps).
--
-- DO NOT RUN without Rob's yes. Run once, as the platform database owner, on the platform Postgres
-- (the one behind hskrg.com DATABASE_URL), after db/rcg_staff_role.sql:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -f db/rcg_brand_kit_versions_view.sql
-- Preview first (local dry run, rolled back):
--   node scripts/rcg-staff-role-preview.mjs --dry-run postgres://...local... db/rcg_brand_kit_versions_view.sql
-- Until it runs, RCG Brand kit saves still work (rcg.brand_kits already allows select, insert,
-- update) but no version snapshot is written, and uploads say so.
--
-- The view exposes workspace 'rob-referrals' rows only, WITH CHECK OPTION stops a snapshot for any
-- other workspace, and the role gets select and insert only (no update, no delete).
-- Nothing here changes an existing row or another role's rights. The table statement is the same
-- idempotent one hskrg.com runs (frontend/lib/staff/seo-brand-schema.ts); it is a no-op when the
-- table exists.

begin;

create table if not exists public.pavilion_brand_kit_versions (
  id text primary key,
  kit_id text not null,
  workspace_id text not null,
  status text not null,
  inputs jsonb not null default '{}'::jsonb,
  followups jsonb not null default '[]'::jsonb,
  output_md text,
  output_json jsonb,
  yaml_tokens text,
  model text,
  created_by text,
  created_at timestamptz not null default now(),
  note text
);

create or replace view rcg.brand_kit_versions with (security_barrier = true) as
  select * from public.pavilion_brand_kit_versions where workspace_id = 'rob-referrals'
  with cascaded check option;
grant select, insert on rcg.brand_kit_versions to rcg_staff;

commit;
