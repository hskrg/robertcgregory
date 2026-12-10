-- PLAT-1102 B5: the IndexNow ledger for robertcgregory.com/blog (lib/staff/blog-auto.ts). A post that goes live is
-- pinged at most once per URL per UTC day: the release cron claims the row first (insert ... on conflict do nothing)
-- and pings only when the claim is new, so a retry or a second run never pings again.
--
-- DO NOT RUN without Rob's yes. Run once, as the platform database owner, on the platform Postgres (the one behind
-- RCG_DATABASE_URL), after db/rcg_blog_posts.sql:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f db/plat-1102-rcg-blog-pings.sql
-- Until it runs, the release cron still releases posts but sends no IndexNow ping (the answer names this file).
-- Additive: one new table; nothing existing changes. Safe to run twice. rcg_staff gets select and insert only.

create table if not exists public.staff_referral_blog_pings (
  kind text not null check (kind in ('indexnow')),
  url text not null,
  day date not null,
  sent boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (kind, url, day)
);

grant select, insert, update on public.staff_referral_blog_pings to rcg_staff;
