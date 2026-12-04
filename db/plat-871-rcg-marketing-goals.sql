-- PLAT-871 line 9: RCG Marketing scorecard goals (robertcgregory.com).
--
-- What it adds: one new table, rcg.marketing_goals, and rights on it for rcg_staff.
--   - It holds only the goal targets I change on the Marketing scorecard (Business Rocket keeps
--     the same thing in br_marketing_goals). Without a row the scorecard uses the default goals.
--   - One row, for the one RCG scorecard org ('rcg').
--   - select, insert, update only. No DELETE (rcg_staff never has it): "back to defaults" saves an
--     empty list with an UPDATE and keeps the row.
--
-- Nothing else changes: no existing table, view, row or role is touched, and nothing is dropped.
-- No row is written. Safe to run twice (if not exists; grant is idempotent).
--
-- Run once on the platform database as the owner, after the dry run
-- (node scripts/plat-871-marketing-goals-dry-run.mjs postgres://localhost/...) and Rob's yes:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f db/plat-871-rcg-marketing-goals.sql
-- Check afterwards:
--   select has_table_privilege('rcg_staff', 'rcg.marketing_goals', 'select, insert, update') as can_write,
--          has_table_privilege('rcg_staff', 'rcg.marketing_goals', 'delete') as can_delete;

create table if not exists rcg.marketing_goals (
  org_id text primary key check (org_id = 'rcg'),
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  goals jsonb not null default '[]'::jsonb check (jsonb_typeof(goals) = 'array'),
  updated_by text,
  updated_at timestamptz not null default now()
);

comment on table rcg.marketing_goals is 'PLAT-871: goal targets I changed on the RCG Marketing scorecard (one row, org rcg). Empty list = the default goals.';

grant select, insert, update on rcg.marketing_goals to rcg_staff;
