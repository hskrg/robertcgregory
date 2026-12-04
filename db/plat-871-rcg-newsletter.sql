-- PLAT-871 line 8: RCG Staff Nurture sequences (newsletter + drips) for robertcgregory.com.
--
-- What it adds: five new tables in the rcg schema and rights on them for rcg_staff. They are the
-- Business Rocket newsletter tables (br_newsletter_campaigns, _drip_steps, _optins, _email_events,
-- br_nurture_cron_runs) with two differences, both because rcg_staff never has DELETE:
--   - rows are never deleted. A removed sequence, step or subscriber gets a stamp
--     (deleted_at / removed_at) and stays, so an unsubscribe is never lost;
--   - the app does not create them (Business Rocket's app does). They come with this file.
--
--   rcg.newsletter_campaigns     one row per sequence (draft or active)
--   rcg.newsletter_drip_steps    the emails of a sequence, in order
--   rcg.newsletter_optins        subscribers: who opted in to which sequence, consent, drip position
--   rcg.newsletter_email_events  what happened to each email (sent, opened, clicked, bounced, ...).
--                                Append-only: rcg_staff may select and insert, not update.
--   rcg.newsletter_cron_runs     the last run of the drip job, for the health check
--
-- Rights for rcg_staff: select, insert, update (events: select, insert). No DELETE, no TRUNCATE.
-- Ids are identity columns, so no sequence grant is needed.
--
-- Nothing else changes: no existing table, view, row or role is touched, and nothing is dropped.
-- No row is written: the tables start empty. Safe to run twice (if not exists; grants are idempotent).
--
-- Run once on the platform database as the owner, after the dry run
-- (node scripts/plat-871-newsletter-dry-run.mjs postgres://localhost/...) and Rob's yes:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f db/plat-871-rcg-newsletter.sql
-- Check afterwards:
--   select table_name from information_schema.tables
--    where table_schema = 'rcg' and table_name like 'newsletter_%' order by 1;
--   select has_table_privilege('rcg_staff', 'rcg.newsletter_optins', 'select, insert, update') as can_write,
--          has_table_privilege('rcg_staff', 'rcg.newsletter_optins', 'delete') as can_delete;

create table if not exists rcg.newsletter_campaigns (
  id text primary key check (id ~ '^[a-z0-9_]{2,48}$'),
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  name text not null check (char_length(name) between 1 and 120),
  status text not null default 'draft' check (status in ('draft', 'active')),
  download_path text not null default '',
  started_at timestamptz,
  started_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists rcg.newsletter_drip_steps (
  campaign_id text not null references rcg.newsletter_campaigns (id),
  step_index integer not null check (step_index between 0 and 11),
  wait_days integer not null check (wait_days between 0 and 90),
  subject text not null check (char_length(subject) between 1 and 180),
  body text not null check (char_length(body) between 1 and 12000),
  body_html text,
  is_active boolean not null default true,
  updated_at timestamptz not null default now(),
  removed_at timestamptz,
  primary key (campaign_id, step_index)
);

create table if not exists rcg.newsletter_optins (
  id bigint generated always as identity primary key,
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  email text not null check (email like '%_@_%'),
  first_name text,
  source text not null,
  opt_in_source text,
  source_url text,
  lead_magnet text not null references rcg.newsletter_campaigns (id),
  tags text[] not null default '{}',
  status text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed', 'bounced', 'complained')),
  consent_at timestamptz,
  consent_type text,
  consent_text text,
  double_opt_in boolean not null default false,
  drip_step integer not null default 0 check (drip_step >= 0),
  next_drip_at timestamptz,
  last_step_sent_at timestamptz,
  drip_status text,
  drip_failures integer not null default 0,
  claimed_at timestamptz,
  claim_id text,
  unsubscribed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create unique index if not exists newsletter_optins_email_magnet_uidx
  on rcg.newsletter_optins (lower(email), lead_magnet);
create index if not exists newsletter_optins_due_idx
  on rcg.newsletter_optins (next_drip_at) where next_drip_at is not null;

create table if not exists rcg.newsletter_email_events (
  id bigint generated always as identity primary key,
  subscriber_id bigint not null references rcg.newsletter_optins (id),
  campaign_id text not null,
  step_index integer not null default 0,
  drip_email_id text not null,
  event_type text not null check (event_type in ('sent', 'test_sent', 'opened', 'clicked', 'unsubscribed', 'bounced', 'complained')),
  provider_message_id text,
  metadata jsonb,
  dedupe_key text,
  created_at timestamptz not null default now()
);

create unique index if not exists newsletter_email_events_dedupe_uidx
  on rcg.newsletter_email_events (dedupe_key) where dedupe_key is not null;
create index if not exists newsletter_email_events_sub_idx
  on rcg.newsletter_email_events (subscriber_id, created_at desc);
create index if not exists newsletter_email_events_campaign_idx
  on rcg.newsletter_email_events (campaign_id, step_index, event_type);

create table if not exists rcg.newsletter_cron_runs (
  job text primary key,
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  ok boolean not null,
  note text not null default '',
  at timestamptz not null default now()
);

comment on table rcg.newsletter_campaigns is 'PLAT-871: RCG nurture sequences (workspace rob-referrals). deleted_at = removed from the desk; the row stays.';
comment on table rcg.newsletter_drip_steps is 'PLAT-871: the emails of an RCG nurture sequence. removed_at = step taken out; the row stays.';
comment on table rcg.newsletter_optins is 'PLAT-871: RCG nurture subscribers. One row per address and sequence. deleted_at = removed from the desk; status and unsubscribed_at stay, so an unsubscribe is never lost.';
comment on table rcg.newsletter_email_events is 'PLAT-871: RCG nurture email events. Append-only. dedupe_key keeps one sent event per subscriber, sequence and step.';
comment on table rcg.newsletter_cron_runs is 'PLAT-871: last run of each RCG nurture job, read by the nurture health check.';

grant select, insert, update on rcg.newsletter_campaigns to rcg_staff;
grant select, insert, update on rcg.newsletter_drip_steps to rcg_staff;
grant select, insert, update on rcg.newsletter_optins to rcg_staff;
grant select, insert on rcg.newsletter_email_events to rcg_staff;
grant select, insert, update on rcg.newsletter_cron_runs to rcg_staff;
