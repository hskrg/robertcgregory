-- PLAT-1097: RCG SEO changes (robertcgregory.com). One row per SEO change, bound to an exact version hash, with
-- a state machine and guarded claims, like Business Rocket's seo_changes (PLAT-1070 + the PLAT-1075 PR-lane columns).
--
-- What it adds: one new table, rcg.seo_changes, and rights on it for rcg_staff.
--   - select, insert, update only. No DELETE (rcg_staff never has it): a change is dismissed, undone or failed by an
--     UPDATE and the row stays as the record.
--   - Every write the app makes is one guarded UPDATE on one row (WHERE id AND state AND version_hash).
--
-- Nothing else changes: no existing table, view, row or role is touched, and nothing is dropped. Safe to run twice
-- (if not exists; the state check is replaced by name; grants are idempotent).
--
-- DO NOT RUN without Rob's yes. Run once on the platform database as the owner, after db/rcg_staff_role.sql:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f db/plat-1097-rcg-seo-changes.sql
-- Check afterwards:
--   select has_table_privilege('rcg_staff', 'rcg.seo_changes', 'select, insert, update') as can_write,
--          has_table_privilege('rcg_staff', 'rcg.seo_changes', 'delete') as can_delete;
--
-- States (lib/staff/seo/changes.ts; @hskrg/seo SEO_CHANGE_STATES):
--   proposed -> approved | preflight_failed | failed | dismissed
--   direct lane (rcg_blog_posts): approved -> applying -> applied -> verified | undone
--   PR lane (app pages): approved -> pr_open -> merged -> deployed -> verified | failed -> undone (revert merged)

create table if not exists rcg.seo_changes (
  id text primary key,
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  -- The fix ticket this change carries (rcg.seo_workspace.engine.fixTickets). One row per ticket.
  ticket_id text not null,
  site_id text not null default 'rcg',
  url text not null default '',
  -- What the change writes: 'page' (a proposal), 'rcg_blog_post' (direct lane), 'route' (an app page, PR lane).
  object_type text not null default 'page',
  object_id text not null default '',
  -- The ticket's issue id (title_too_long, links_to_redirect, ...).
  kind text not null default '',
  field text not null default '',
  before_value text,
  after_value text,
  before_hash text not null default '',
  -- sha256(['seo-change-v2', siteId, objectType, objectId, field, liveBeforeHash, payloadHash]).
  version_hash text not null,
  -- direct (rcg_blog_posts) | pr (app pages in hskrg/robertcgregory).
  lane text not null default '',
  state text not null default 'proposed',
  preflight_record jsonb,
  qa_result jsonb,
  system_fix_card text,
  -- The post's SEO overrides and body before the write (the Undo snapshot) and the sha256 of what was written.
  before_content text,
  written_hash text,
  ticket jsonb not null default '{}'::jsonb,
  apply_record jsonb,
  claimed_at timestamptz,
  applied_at timestamptz,
  verified_at timestamptz,
  undone_at timestamptz,
  -- PLAT-1075 PR lane.
  pr_url text,
  pr_number integer,
  pr_branch text,
  pr_head_sha text,
  pr_base_sha text,
  pr_preflight_record jsonb,
  merge_sha text,
  merged_at timestamptz,
  deployed_at timestamptz,
  verify_attempts jsonb not null default '[]'::jsonb,
  revert_pr_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint seo_changes_workspace_version_hash_key unique (workspace_id, version_hash),
  constraint seo_changes_workspace_ticket_key unique (workspace_id, ticket_id)
);

alter table rcg.seo_changes drop constraint if exists seo_changes_state_check;
alter table rcg.seo_changes add constraint seo_changes_state_check check (state in ('proposed', 'approved', 'applying', 'applied', 'verified', 'undone', 'stale', 'failed', 'preflight_failed', 'dismissed', 'pr_open', 'merged', 'deployed'));

create index if not exists seo_changes_lane_state on rcg.seo_changes (lane, state);

comment on table rcg.seo_changes is 'PLAT-1097: RCG SEO changes for robertcgregory.com (one row per change, exact version hash, guarded state).';

grant select, insert, update on rcg.seo_changes to rcg_staff;
