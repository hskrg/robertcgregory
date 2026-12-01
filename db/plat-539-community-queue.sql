-- PLAT-539: the RCG Staff By hand desk (community outbound queue Rob posts by hand).
--
-- DO NOT RUN without Rob's yes. Run once, as the platform database owner, on the platform Postgres
-- (the one behind hskrg.com DATABASE_URL), after db/rcg_staff_role.sql:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -f db/plat-539-community-queue.sql
-- Preview first:
--   node scripts/rcg-staff-role-preview.mjs db/plat-539-community-queue.sql            (static: grants)
--   node scripts/plat-539-community-dry-run.mjs postgres://...local...                (local only: applies
--     the file in one transaction, lists the tables, checks and rights, and rolls back)
-- Until it runs: the By hand desk says the database step is needed. Nothing else changes.
--
-- What it changes:
-- 1. New RCG-only table staff_referral_communities (every row is workspace rob-referrals): one row
--    per community Rob posts to by hand (Reddit subreddit, Facebook group, public forum, Slack
--    community, LinkedIn group). Discord is not a kind and its hosts are refused (Rob's rule).
--    The rules Rob copied, their source link and the date checked; referral link and
--    self-promotion rules; weekly cap (0 to 7); account age and karma note.
-- 2. New RCG-only table staff_referral_community_drafts: one row per draft for a community.
--    - No URL column for the referral link: link_kind plus link_ref point at a /go slug or a
--      staff_referral_job_links id, like staff_referral_roles. Never a typed URL.
--    - No bonus or payout column.
--    - posted_url is the live link Rob pastes after posting by hand (https only).
-- 3. rcg_staff gets select, insert and update only. No delete: Skip sets status skipped.
-- No existing row, other table or other role's rights change. Nothing here posts or sends.

begin;

create table if not exists public.staff_referral_communities (
  id text primary key,
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  kind text not null check (kind in ('reddit', 'facebook_group', 'forum', 'slack', 'linkedin_group')),
  name text not null check (length(name) between 1 and 120),
  url text not null check (url like 'https://%' and length(url) <= 600 and url !~* '^https://([a-z0-9-]+\.)*(discord\.com|discord\.gg|discordapp\.com)(/|$)'),
  rules_text text not null default '' check (length(rules_text) <= 8000),
  rules_source_url text not null default '' check (rules_source_url = '' or rules_source_url like 'https://%'),
  rules_checked_on date,
  referral_links text not null default 'unknown' check (referral_links in ('allowed', 'megathread_only', 'not_allowed', 'unknown')),
  self_promo text not null default 'unknown' check (self_promo in ('allowed', 'limited', 'not_allowed', 'unknown')),
  weekly_cap integer not null default 1 check (weekly_cap between 0 and 7),
  account_note text not null default '' check (length(account_note) <= 500),
  status text not null default 'active' check (status in ('active', 'skipped')),
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists staff_referral_communities_url_uidx
  on public.staff_referral_communities (workspace_id, lower(url));

create table if not exists public.staff_referral_community_drafts (
  id text primary key,
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  community_id text not null references public.staff_referral_communities (id),
  post_type text not null default 'post' check (post_type in ('post', 'comment', 'megathread_comment')),
  title text not null default '' check (length(title) <= 300),
  body text not null default '' check (length(body) <= 10000),
  link_kind text not null default '' check (link_kind in ('', 'go', 'job_link')),
  link_ref text not null default '' check (length(link_ref) <= 120 and (link_kind <> '' or link_ref = '')),
  status text not null default 'draft' check (status in ('draft', 'approved', 'posted', 'skipped')),
  posted_url text not null default '' check (posted_url = '' or (posted_url like 'https://%' and length(posted_url) <= 600)),
  posted_at timestamptz,
  -- A posted draft always has its live link and time.
  constraint staff_referral_community_drafts_posted_check check (status <> 'posted' or (posted_url <> '' and posted_at is not null)),
  approved_at timestamptz,
  approved_by text not null default '',
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists staff_referral_community_drafts_status_idx
  on public.staff_referral_community_drafts (workspace_id, status);
create index if not exists staff_referral_community_drafts_community_idx
  on public.staff_referral_community_drafts (community_id, posted_at);

grant select, insert, update on staff_referral_communities to rcg_staff;
grant select, insert, update on staff_referral_community_drafts to rcg_staff;

commit;
