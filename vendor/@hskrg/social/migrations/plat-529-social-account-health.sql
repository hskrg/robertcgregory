-- PLAT-529 migration template. Copy into the brand repo, replace {{table}} with the brand's social
-- account table, and let Rob apply it (scripts/social-account-health-migration.mjs --apply in platform).
-- Idempotent. Never run from an agent session. Same SQL as socialAccountHealthMigrationSql(table).
-- PLAT-529: last error / last OK on every social account row (columns, not meta jsonb).
alter table {{table}} add column if not exists last_error text;
alter table {{table}} add column if not exists last_error_at timestamptz;
alter table {{table}} add column if not exists last_ok_at timestamptz;
alter table {{table}} add column if not exists last_error_http int;
alter table {{table}} add column if not exists health text not null default 'ok';

-- PLAT-529: one open alert per brand:network:class. A repeat does not re-alert; recovery deletes it.
create table if not exists social_connection_alerts (
  key text primary key,
  brand text not null,
  network text not null,
  class text not null,
  workspace_id text not null default '',
  account_label text not null default '',
  first_failed_at timestamptz not null default now(),
  last_failed_at timestamptz not null default now(),
  last_error text not null default '',
  failures int not null default 1
);
