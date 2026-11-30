-- Platform table DDL used by RCG Staff, copied verbatim from hskrg/platform main aeec3e8:
--   frontend/lib/social-schedule/schema.ts (SOCIAL_SCHEDULE_SCHEMA_SQL, desk log from @hskrg/social deskLogSchemaSql)
--   frontend/lib/staff/seo-brand-schema.ts (pavilion_brand_kits)
--   frontend/lib/staff/seo-brand-schema.ts (pavilion_brand_kit_versions, PLAT-554, from main 7c61d34e)
-- TEST FIXTURE ONLY. The platform owns these tables and runs this DDL; RCG never does.
create table if not exists staff_social_accounts (
  owner_scope text not null,
  account_key text not null,
  provider text not null check (provider in ('meta')),
  page_id text not null default '',
  page_name text not null default '',
  ig_user_id text not null default '',
  ig_username text not null default '',
  pending_pages jsonb not null default '[]'::jsonb,
  ciphertext text not null,
  connected_by text not null default '',
  updated_at timestamptz not null default now(),
  primary key (owner_scope, account_key, provider)
);

create table if not exists staff_social_posts (
  id text primary key,
  owner_scope text not null,
  account_key text not null,
  network text not null check (network in ('facebook', 'instagram', 'linkedin', 'tiktok', 'youtube', 'google_business')),
  format text not null default 'feed' check (format in ('feed', 'carousel', 'story', 'image', 'short', 'long')),
  caption text not null default '',
  link_url text not null default '',
  media_urls jsonb not null default '[]'::jsonb,
  scheduled_at timestamptz not null,
  time_zone text not null default 'America/New_York',
  status text not null default 'scheduled'
    check (status in ('scheduled', 'publishing', 'published', 'failed', 'held', 'cancelled')),
  hold_reason text not null default '',
  external_id text not null default '',
  last_error text not null default '',
  attempts int not null default 0,
  source_ref text not null default '',
  created_by text not null default '',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists staff_social_posts_due_idx on staff_social_posts (status, scheduled_at);
create unique index if not exists staff_social_posts_source_idx
  on staff_social_posts (owner_scope, source_ref) where source_ref <> '';

create table if not exists staff_google_business_connections (
  product text not null,
  workspace_id text not null,
  account_email text not null default '',
  creds_enc text not null,
  meta jsonb not null default '{}'::jsonb,
  status text not null default 'connected'
    check (status in ('connected', 'error', 'revoked')),
  last_error text not null default '',
  connected_by text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (product, workspace_id)
);

create index if not exists staff_google_business_connections_status_idx
  on staff_google_business_connections (status, updated_at);

create table if not exists staff_referral_clicks (
  id text primary key,
  workspace_id text not null,
  asset text not null,
  channel text not null,
  created_at timestamptz not null default now()
);

create index if not exists staff_referral_clicks_window_idx
  on staff_referral_clicks (workspace_id, created_at);

create table if not exists staff_referral_outbound (
  id text primary key,
  workspace_id text not null,
  kind text not null check (kind in ('sent', 'reply', 'bounce', 'opt_out')),
  created_at timestamptz not null default now()
);

create index if not exists staff_referral_outbound_window_idx
  on staff_referral_outbound (workspace_id, kind, created_at);

alter table staff_referral_outbound add column if not exists email text;

create table if not exists staff_referral_prospects (
  id text primary key,
  workspace_id text not null default 'rob-referrals',
  pool_type text not null check (pool_type in ('company', 'expert')),
  program text not null default '',
  skill_cluster text not null default '',
  payout_tier text not null default '25_100' check (payout_tier in ('3000', '1000', '500', '25_100')),
  status text not null default 'sourced'
    check (status in ('sourced', 'contact_mapped', 'email_found', 'verified', 'suppressed', 'skipped')),
  company_name text not null default '',
  company_status text not null default 'unknown' check (company_status in ('active', 'defunct', 'unknown')),
  estimated_headcount text not null default '',
  location text not null default '',
  country text not null default '',
  sole_trader boolean not null default false,
  contact_name text not null default '',
  contact_title text not null default '',
  email text,
  email_verification_status text not null default 'none'
    check (email_verification_status in ('none', 'public_source', 'mx_ok', 'verified', 'deduced', 'invalid')),
  email_source_url text not null default '',
  source text not null default '',
  source_url text not null default '',
  source_tag text not null default '',
  source_tags text not null default '',
  outreach_angle text not null default '',
  conspicuous_publication_source text not null default '',
  suppression_reason text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists staff_referral_prospects_email_uidx
  on staff_referral_prospects (workspace_id, lower(email)) where email is not null;
create unique index if not exists staff_referral_prospects_dedupe_uidx
  on staff_referral_prospects (workspace_id, pool_type, lower(company_name), lower(source_url));
create index if not exists staff_referral_prospects_filter_idx
  on staff_referral_prospects (workspace_id, pool_type, program, skill_cluster, status);

create table if not exists staff_referral_suppressions (
  workspace_id text not null,
  email text not null,
  reason text not null default '',
  created_at timestamptz not null default now(),
  primary key (workspace_id, email)
);

insert into staff_referral_suppressions (workspace_id, email, reason)
  select distinct workspace_id, lower(email), kind from staff_referral_outbound
   where kind in ('opt_out', 'bounce', 'reply') and email is not null and email <> ''
  on conflict (workspace_id, email) do nothing;

-- PLAT-523: Rob Referrals email outbound. The desk drafts each email (touch 1 and follow-ups,
-- one row per step per address); Staff approves; the outbound tick sends approved rows.
alter table staff_referral_outbound add column if not exists message_id text;
alter table staff_referral_outbound add column if not exists queue_id text;
create table if not exists staff_referral_email_queue (
  id text primary key,
  workspace_id text not null default 'rob-referrals',
  prospect_id text not null default '',
  to_email text not null,
  step_index int not null default 0,
  delay_days int not null default 0,
  subject text not null default '',
  body text not null default '',
  status text not null default 'draft'
    check (status in ('draft', 'approved', 'sending', 'sent', 'failed', 'skipped', 'cancelled')),
  approved_by text not null default '',
  approved_at timestamptz,
  review_note text not null default '',
  attempts int not null default 0,
  message_id text not null default '',
  sent_subject text not null default '',
  sent_body text not null default '',
  sent_at timestamptz,
  last_error text not null default '',
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists staff_referral_email_queue_due_idx
  on staff_referral_email_queue (workspace_id, status, approved_at);
create index if not exists staff_referral_email_queue_addr_idx
  on staff_referral_email_queue (workspace_id, lower(to_email), step_index);
create table if not exists staff_referral_mailbox_state (
  workspace_id text primary key,
  imap_last_uid bigint not null default 0,
  imap_uid_validity text not null default '',
  updated_at timestamptz not null default now()
);

alter table staff_social_posts add column if not exists approved_by text not null default '';
alter table staff_social_posts add column if not exists approved_at timestamptz;
alter table staff_social_posts add column if not exists review_note text not null default '';
alter table staff_social_posts add column if not exists cover_url text not null default '';
-- PLAT-481: the publisher's cap refusal (status stays scheduled, shows as Overdue) and an
-- operator's Override cap note for the next send.
alter table staff_social_posts add column if not exists cap_hold text not null default '';
alter table staff_social_posts add column if not exists cap_override_note text not null default '';
-- PLAT-475: Unsplash credit for a Find image pick (JSON: photo id, photographer, links).
alter table staff_social_posts add column if not exists image_credit text not null default '';
-- PLAT-495: Rob Referrals content source ('referral' or 'ugc'), shown as the Queue badge and filter.
alter table staff_social_posts add column if not exists content_source text not null default '';
create table if not exists staff_social_post_events (
  id text primary key,
  post_id text not null,
  owner_scope text not null,
  action text not null,
  actor text not null default '',
  note text not null default '',
  meta_json text not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists staff_social_post_events_post_idx on staff_social_post_events (post_id, created_at desc);

alter table staff_social_posts drop constraint if exists staff_social_posts_network_check;
alter table staff_social_posts add constraint staff_social_posts_network_check
  check (network in ('facebook', 'instagram', 'linkedin', 'tiktok', 'youtube', 'google_business'));
alter table staff_social_posts drop constraint if exists staff_social_posts_format_check;
alter table staff_social_posts add constraint staff_social_posts_format_check
  check (format in ('feed', 'carousel', 'story', 'image', 'short', 'long'));

alter table staff_social_accounts drop constraint if exists staff_social_accounts_provider_check;
alter table staff_social_accounts add constraint staff_social_accounts_provider_check
  check (provider in ('meta', 'linkedin', 'youtube'));
alter table staff_social_accounts add column if not exists expires_at timestamptz;
alter table staff_social_accounts add column if not exists app_key text not null default '';
-- PLAT-502: the platform permalink and the post-publish verifier verdict. A published row with
-- no permalink is "not verified", never success, and does not count toward caps.
alter table staff_social_posts add column if not exists external_url text not null default '';
alter table staff_social_posts add column if not exists verify jsonb not null default '{}'::jsonb;
alter table staff_social_posts add column if not exists verify_rollbacks int not null default 0;
create table if not exists staff_desk_events (
  id text primary key,
  at timestamptz not null default now(),
  actor text not null default '',
  brand text not null default '',
  workspace_id text not null default '',
  desk text not null,
  action text not null,
  outcome text not null,
  object_id text not null,
  channel text not null default '',
  request text not null default '',
  response_code int,
  platform_post_id text not null default '',
  platform_url text not null default '',
  error text not null default '',
  meta jsonb not null default '{}'::jsonb,
  ref_event_id text not null default ''
);
create index if not exists staff_desk_events_at_idx on staff_desk_events (at desc);
create index if not exists staff_desk_events_object_idx on staff_desk_events (workspace_id, object_id, at desc);
create index if not exists staff_desk_events_outcome_idx on staff_desk_events (outcome, at desc);

create table if not exists pavilion_brand_kits (
  id text primary key,
  workspace_id text not null,
  status text not null default 'draft',
  title text not null,
  inputs jsonb not null default '{}'::jsonb,
  followups jsonb not null default '[]'::jsonb,
  output_md text,
  output_json jsonb,
  yaml_tokens text,
  model text,
  created_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  approved_at timestamptz
);

create index if not exists pavilion_brand_kits_workspace_idx
  on pavilion_brand_kits (workspace_id, updated_at desc);

create table if not exists pavilion_brand_kit_versions (
  id text primary key,
  kit_id text not null,
  workspace_id text not null,
  status text not null,
  inputs jsonb not null default '{}'::jsonb,
  followups jsonb not null default '[]'::jsonb,
  output_md text,
  output_json jsonb,
  yaml_tokens text,
  model text,
  created_by text,
  created_at timestamptz not null default now(),
  note text
);

create index if not exists pavilion_brand_kit_versions_kit_idx
  on pavilion_brand_kit_versions (kit_id, created_at desc);
