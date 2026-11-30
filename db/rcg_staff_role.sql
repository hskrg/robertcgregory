-- PLAT-577 R2: the rcg_staff Postgres role for RCG Staff (robertcgregory.com/staff).
--
-- DO NOT RUN without Rob's yes. Run once, as the platform database owner, on the platform
-- Postgres (the one behind hskrg.com DATABASE_URL), after reviewing the preview:
--   node scripts/rcg-staff-role-preview.mjs
-- Run with psql so the password never sits in this file or in shell history:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -v rcg_staff_password="$(read -rs p; echo "$p")" -f db/rcg_staff_role.sql
-- Then put the rcg_staff connection string in RCG_DATABASE_URL on the robertcgregory Vercel project.
--
-- What the role can do:
-- - Read and write only the RCG desks' rows, scoped to workspace / owner_scope 'rob-referrals'.
-- - RCG-only tables (staff_referral_*) are granted directly, by table and by verb.
-- - Tables shared with other workspaces (social posts and events, social accounts, the desk log,
--   brand kits) are reached only through filtered views in schema rcg. WITH CHECK OPTION stops
--   a write that would land outside 'rob-referrals'. The role has no rights on the base tables.
-- - No DDL: no CREATE on any schema, no table ownership, no TRUNCATE, no DELETE, no secrets
--   (social account tokens and Buffer keys are not visible).
-- Nothing here changes an existing table, row or another role's rights.

begin;

create role rcg_staff with login nosuperuser nocreatedb nocreaterole noinherit noreplication nobypassrls connection limit 5;
alter role rcg_staff password :'rcg_staff_password';
alter role rcg_staff set statement_timeout = '15s';
alter role rcg_staff set lock_timeout = '5s';
alter role rcg_staff set idle_in_transaction_session_timeout = '30s';
alter role rcg_staff set search_path = rcg, public;

-- Schemas: use only. No CREATE anywhere.
create schema if not exists rcg;
revoke all on schema rcg from public;
grant usage on schema rcg to rcg_staff;
grant usage on schema public to rcg_staff;
revoke create on schema public from rcg_staff;

-- RCG-only tables (every row is workspace rob-referrals).
grant select, insert, update on staff_referral_prospects to rcg_staff;
grant select on staff_referral_suppressions to rcg_staff;
grant select, insert, update on staff_referral_email_queue to rcg_staff;
grant select on staff_referral_outbound to rcg_staff;
grant select on staff_referral_clicks to rcg_staff;

-- Shared tables: filtered views only.
create or replace view rcg.social_posts with (security_barrier = true) as
  select * from public.staff_social_posts where owner_scope = 'rob-referrals'
  with cascaded check option;
grant select, insert, update on rcg.social_posts to rcg_staff;

create or replace view rcg.social_post_events with (security_barrier = true) as
  select * from public.staff_social_post_events where owner_scope = 'rob-referrals'
  with cascaded check option;
grant select, insert on rcg.social_post_events to rcg_staff;

-- Connection status only: no token ciphertext, no pending page list.
create or replace view rcg.social_accounts with (security_barrier = true) as
  select owner_scope, account_key, provider, page_id, page_name, ig_user_id, ig_username,
         connected_by, expires_at, updated_at
    from public.staff_social_accounts where owner_scope = 'rob-referrals';
grant select on rcg.social_accounts to rcg_staff;

create or replace view rcg.desk_events with (security_barrier = true) as
  select * from public.staff_desk_events where workspace_id = 'rob-referrals'
  with cascaded check option;
grant select, insert on rcg.desk_events to rcg_staff;

create or replace view rcg.brand_kits with (security_barrier = true) as
  select * from public.pavilion_brand_kits where workspace_id = 'rob-referrals'
  with cascaded check option;
grant select, insert, update on rcg.brand_kits to rcg_staff;

commit;
