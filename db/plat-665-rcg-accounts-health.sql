-- PLAT-665: RCG Staff Accounts shows "Last verified <ET>" after a passing connect, refresh or publish.
--
-- rcg.social_accounts is re-created with the same columns, in the same order, as
-- db/rcg_staff_role.sql, plus three PLAT-529 health columns appended at the end:
--   last_ok_at, health, last_error_at
-- The base columns come from the PLAT-529 social-account-health migration, applied to
-- public.staff_social_accounts on 11/28 (PLAT-533). If they are missing, this file fails and the
-- transaction leaves the view unchanged.
--
-- Still no token columns (ciphertext, pending_pages, app_key) and no last_error text. Rights stay
-- the same: create or replace keeps rcg_staff's SELECT, and the grant below is SELECT only.
-- No table, row or role changes.
--
-- Run once on the platform database as the owner, after the dry run
-- (node scripts/plat-665-accounts-health-dry-run.mjs postgres://localhost/...) and Rob's yes:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f db/plat-665-rcg-accounts-health.sql
-- Check afterwards:
--   select column_name from information_schema.columns
--    where table_schema = 'rcg' and table_name = 'social_accounts' order by ordinal_position;

create or replace view rcg.social_accounts with (security_barrier = true) as
  select owner_scope, account_key, provider, page_id, page_name, ig_user_id, ig_username,
         connected_by, expires_at, updated_at,
         last_ok_at, health, last_error_at
    from public.staff_social_accounts where owner_scope = 'rob-referrals';
grant select on rcg.social_accounts to rcg_staff;
