-- PLAT-576: referral roles for robertcgregory.com/roles and the RCG Staff Roles desk.
--
-- DO NOT RUN without Rob's yes. Run once, as the platform database owner, on the platform Postgres
-- (the one behind hskrg.com DATABASE_URL), after db/rcg_staff_role.sql and db/rcg_referral_programs.sql:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -f db/plat-576-referral-roles.sql
-- Preview first:
--   node scripts/rcg-staff-role-preview.mjs db/plat-576-referral-roles.sql                (static: grants)
--   node scripts/plat-576-roles-dry-run.mjs postgres://...local...                       (local only: applies
--     the file in one transaction, lists the table, checks and rights, and rolls back)
-- Until it runs: /roles lists nothing (noindex), and the Roles desk says the database step is needed.
--
-- What it changes:
-- 1. A new RCG-only table staff_referral_roles (every row is workspace rob-referrals), like
--    staff_referral_job_links: one row per role in the approval queue. The card calls it
--    referral_roles; the staff_referral_ prefix keeps it with the other RCG tables.
--    - No referral URL or code column: the apply link is picked from saved links only (link_kind
--      plus link_ref: a /go slug, a staff_referral_job_links id, or the micro1 role id).
--    - No referral bonus or payout column. candidate_pay and payout_text hold only the official
--      listing's own terms, with the listing as the source.
-- 2. rcg_staff gets select, insert and update only. No delete: Archive sets status archived.
-- No existing row, other table or other role's rights change. Nothing here sends mail or posts.

begin;

create table if not exists public.staff_referral_roles (
  id text primary key,
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  type text not null check (type in ('data_training', 'ugc')),
  platform text not null check (platform in (
    'mercor', 'micro1', 'alignerr', 'turing', 'outlier',
    'sideshift', 'launchpoint', 'contentrewards', 'joinbrands')),
  external_id text check (external_id is null or length(external_id) between 1 and 120),
  title text not null check (length(title) between 1 and 200),
  domain text not null default 'Generalist' check (domain in (
    'Software Engineering', 'Business Operations', 'Healthcare', 'Law', 'Finance', 'Accounting',
    'Medicine', 'Data Science', 'Math', 'Science', 'Engineering', 'Generalist')),
  candidate_pay text not null default '' check (length(candidate_pay) <= 160),
  pay_source_url text not null default '' check (pay_source_url = '' or pay_source_url like 'https://%'),
  summary text not null default '' check (length(summary) <= 900),
  highlights text not null default '' check (length(highlights) <= 1000),
  source_url text not null default '' check (source_url = '' or source_url like 'https://%'),
  source_description text not null default '' check (length(source_description) <= 20000),
  source_changed boolean not null default false,
  social_draft text not null default '' check (length(social_draft) <= 1200),
  link_kind text not null default '' check (link_kind in ('', 'go', 'job_link', 'micro1_role')),
  link_ref text not null default '' check (length(link_ref) <= 120),
  status text not null default 'needs_link' check (status in ('needs_link', 'pending_approval', 'approved', 'archived')),
  archived_reason text not null default '' check (archived_reason in ('', 'left_sitemap', 'closed', 'rob', 'one_time')),
  payout_model text not null default '' check (payout_model in ('', 'per_video', 'per_views', 'per_post', 'package', 'retainer', 'pool', 'mixed')),
  payout_text text not null default '' check (length(payout_text) <= 160),
  creator_fee_text text not null default '' check (length(creator_fee_text) <= 200),
  follower_requirement text not null default '' check (follower_requirement in ('', 'none', 'campaign_sets', 'min_count')),
  follower_min integer check (follower_min is null or follower_min >= 0),
  delivery text not null default '' check (delivery in ('', 'delivers_files', 'posts_own_account', 'posts_new_account', 'either')),
  product_handling text not null default '' check (product_handling in ('', 'shipped_free', 'buy_then_reimbursed', 'none', 'varies')),
  -- A live role always has a summary and a link.
  constraint staff_referral_roles_live_check check (status <> 'approved' or (summary <> '' and link_kind <> '' and link_ref <> '')),
  last_seen_at timestamptz,
  approved_at timestamptz,
  approved_by text not null default '',
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists staff_referral_roles_external_uidx
  on public.staff_referral_roles (workspace_id, platform, external_id) where external_id is not null;
create index if not exists staff_referral_roles_status_idx
  on public.staff_referral_roles (workspace_id, status);

grant select, insert, update on staff_referral_roles to rcg_staff;

commit;
