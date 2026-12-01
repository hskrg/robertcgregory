-- PLAT-658: read-only Reddit keyword alerts for the RCG Staff By hand desk.
--
-- DO NOT RUN without Rob's yes. Run once, as the platform database owner, on the platform Postgres
-- (the one behind hskrg.com DATABASE_URL), after db/plat-539-community-queue.sql:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -f db/plat-658-community-alerts.sql
-- Preview first:
--   node scripts/rcg-staff-role-preview.mjs db/plat-658-community-alerts.sql              (static: grants)
--   node scripts/plat-658-community-alerts-dry-run.mjs postgres://...local...             (local only:
--     applies the file in one transaction, lists the tables, checks and rights, and rolls back)
-- Until it runs: Check now still works on the keywords and subreddits typed in the desk, but they and
-- the matches are not saved, and the desk says the database step is needed. Nothing else changes.
--
-- What it changes:
-- 1. New RCG-only table staff_referral_community_alerts: the keywords and subreddits Rob picked
--    (up to 20 and 10), the last check time and its note. One row per alert source.
-- 2. New RCG-only table staff_referral_community_alert_matches: one row per Reddit post that
--    matched (keyed by the post id, so a post is stored once). Title, subreddit, https link on
--    www.reddit.com, time posted, matched keywords, and status new, drafted or dismissed. A drafted
--    match points at the staff_referral_community_drafts row Rob made from it.
-- 3. rcg_staff gets select, insert and update only. No delete: Dismiss sets status dismissed.
-- No existing row, other table or other role's rights change. Nothing here posts or replies.

begin;

create table if not exists public.staff_referral_community_alerts (
  id text primary key check (id ~ '^rca_[a-z0-9_]{1,40}$'),
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  source text not null default 'reddit_search_rss' check (source = 'reddit_search_rss'),
  keywords text[] not null default '{}' check (cardinality(keywords) <= 20),
  subreddits text[] not null default '{}' check (cardinality(subreddits) <= 10),
  last_checked_at timestamptz,
  last_note text not null default '' check (length(last_note) <= 500),
  updated_by text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.staff_referral_community_alert_matches (
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  item_id text not null check (item_id ~ '^t3_[a-z0-9]{1,16}$'),
  subreddit text not null check (subreddit ~ '^[A-Za-z0-9_]{2,21}$'),
  title text not null default '' check (length(title) <= 400),
  url text not null check (url like 'https://www.reddit.com/r/%' and length(url) <= 600),
  published_at timestamptz not null,
  keywords text[] not null default '{}' check (cardinality(keywords) <= 20),
  status text not null default 'new' check (status in ('new', 'drafted', 'dismissed')),
  draft_id text references public.staff_referral_community_drafts (id),
  -- A drafted match always points at its draft.
  constraint staff_referral_community_alert_matches_drafted_check check (status <> 'drafted' or draft_id is not null),
  first_seen_at timestamptz not null default now(),
  updated_by text not null default '',
  updated_at timestamptz not null default now(),
  primary key (workspace_id, item_id)
);

create index if not exists staff_referral_community_alert_matches_status_idx
  on public.staff_referral_community_alert_matches (workspace_id, status, published_at desc);

grant select, insert, update on staff_referral_community_alerts to rcg_staff;
grant select, insert, update on staff_referral_community_alert_matches to rcg_staff;

commit;
