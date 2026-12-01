-- PLAT-538: RCG Pool programs. The UGC creator pool type and per-job referral links (Alignerr, Turing).
--
-- DO NOT RUN without Rob's yes. Run once, as the platform database owner, on the platform Postgres
-- (the one behind hskrg.com DATABASE_URL), after db/rcg_staff_role.sql:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -f db/rcg_referral_programs.sql
-- Preview first:
--   node scripts/rcg-staff-role-preview.mjs db/rcg_referral_programs.sql                       (static: grants)
--   node scripts/rcg-staff-role-preview.mjs --dry-run postgres://...local... db/rcg_referral_programs.sql
--     (local only: applies the role file and this file in one transaction, lists rights, rolls back)
-- Until it runs: the Pool desk, Programs panel, Mercor/Alignerr/Turing/Outlier expert rows and Move
-- selected all work; adding a creator row answers "The creator pool is not set up in the database
-- yet", and Per-job links say the database step is needed. Nothing else changes.
--
-- What it changes:
-- 1. staff_referral_prospects.pool_type also allows 'creator' (SideShift and Launchpoint creators).
--    The check is replaced, never dropped without its replacement: both statements run in this one
--    transaction. Existing rows are all 'company' or 'expert', so the new check validates at once.
-- 2. A new RCG-only table staff_referral_job_links (every row is workspace rob-referrals), like
--    staff_referral_*: one row per job title plus the referral link Rob pasted. rcg_staff gets
--    select, insert and update only. No delete: Retire on the desk sets active = false.
-- No existing row, other table or other role's rights change. Nothing here sends mail.

begin;

alter table public.staff_referral_prospects drop constraint if exists staff_referral_prospects_pool_type_check;
alter table public.staff_referral_prospects add constraint staff_referral_prospects_pool_type_check
  check (pool_type in ('company', 'expert', 'creator'));

create table if not exists public.staff_referral_job_links (
  id text primary key,
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  program text not null check (program in ('alignerr', 'turing')),
  job_title text not null check (length(job_title) between 3 and 120),
  url text not null check (url like 'https://%' and length(url) <= 2000),
  note text not null default '',
  active boolean not null default true,
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists staff_referral_job_links_url_uidx
  on public.staff_referral_job_links (workspace_id, program, url);

grant select, insert, update on staff_referral_job_links to rcg_staff;

commit;
