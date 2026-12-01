-- PLAT-551: RCG Staff Blog desk posts and their labeled syndication queue (robertcgregory.com/blog).
--
-- DO NOT RUN without Rob's yes. Run once, as the platform database owner, on the platform Postgres
-- (the one behind hskrg.com DATABASE_URL), after db/rcg_staff_role.sql:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -f db/rcg_blog_posts.sql
-- Preview first:
--   node scripts/rcg-staff-role-preview.mjs db/rcg_blog_posts.sql                       (static: grants)
--   node scripts/rcg-staff-role-preview.mjs --dry-run postgres://...local... db/rcg_blog_posts.sql
--     (local only: applies the role file and this file in one transaction, lists rights, rolls back)
-- Until it runs, RCG Staff Blog answers "Blog storage is not set up yet" and robertcgregory.com/blog
-- lists no posts. Nothing else changes.
--
-- A new RCG-only table (every row is workspace rob-referrals), like staff_referral_*: rcg_staff gets
-- select, insert and update only. No delete: Remove on the desk sets removed_at. The public
-- robertcgregory.com/blog pages read the same table through the same role.
-- Syndication rows (Medium, Quora, Reddit profile, LinkedIn article, Substack) live in the
-- syndication column: who publishes, state, and the live URL. Nothing here changes an existing
-- table, row or another role's rights.

begin;

create table if not exists public.staff_referral_blog_posts (
  id text primary key,
  slug text not null unique,
  title text not null,
  post_date text not null,
  category text not null default '',
  excerpt text not null default '',
  minutes integer not null default 3,
  body_markdown text not null default '',
  active boolean not null default false,
  scheduled_at timestamptz,
  published_at timestamptz,
  meta jsonb not null default '{}'::jsonb,
  syndication jsonb not null default '[]'::jsonb,
  removed_at timestamptz,
  created_by text not null default '',
  updated_by text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists staff_referral_blog_posts_live_idx
  on public.staff_referral_blog_posts (active, scheduled_at) where removed_at is null;

grant select, insert, update on public.staff_referral_blog_posts to rcg_staff;

commit;
