-- PLAT-654: the separate RCG YouTube title field.
--
-- 1. staff_social_posts gets a title column (empty on every existing row; older rows keep using a
--    short first caption line as the title, see @hskrg/rcg robYoutubeTitle).
-- 2. rcg.social_posts is re-created with the same definition as db/rcg_staff_role.sql so its
--    `select *` picks up the new column (Postgres fixes a view's column list when it is created).
--    create or replace keeps the view's grants to rcg_staff.
--
-- Additive only, no data change. Run once on the platform database as the owner, after a dry run
-- (begin; ... rollback;) and Rob's yes for this migration:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f db/plat-654-social-post-title.sql
-- Check afterwards:
--   select column_name from information_schema.columns
--    where table_schema = 'rcg' and table_name = 'social_posts' and column_name = 'title';

alter table public.staff_social_posts add column if not exists title text not null default '';

create or replace view rcg.social_posts with (security_barrier = true) as
  select * from public.staff_social_posts where owner_scope = 'rob-referrals'
  with cascaded check option;
