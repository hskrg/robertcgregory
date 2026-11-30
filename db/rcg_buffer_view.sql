-- PLAT-612: RCG Staff reads the status of RCG's own Buffer login (owner 'rcg'). Status only.
--
-- DO NOT RUN without Rob's yes. Run once, as the platform database owner, on the platform Postgres
-- (the one behind hskrg.com DATABASE_URL), after db/rcg_staff_role.sql:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -f db/rcg_buffer_view.sql
-- Until it runs, RCG Staff shows the Buffer status from BUFFER_API_KEY_RCG presence only.
--
-- The view exposes owner 'rcg' only and never the secret_enc column: `connected` is a boolean.
-- Nothing here changes an existing row or another role's rights. The table statements are the
-- same idempotent ones hskrg.com runs before every Buffer read (ensureBufferConnectionsTable).

begin;

create table if not exists public.buffer_connections (
  owner text primary key,
  organization_id text not null default '',
  secret_enc text not null default '',
  channels jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.buffer_connections add column if not exists last_ok_at timestamptz;
alter table public.buffer_connections add column if not exists key_source text not null default '';

-- PLAT-612 (QA 11/30): hskrg.com's "Refresh RCG Buffer map" stores only the map when the key is in
-- BUFFER_API_KEY_RCG (key_source 'env', secret_enc ''). That row counts as connected, and
-- key_source says where the key lives ('db' stored key, 'env' server env key). Still no secret column.
-- Re-running this file on a database that already has the older view is safe (the new column is
-- appended; nothing is dropped).
create or replace view rcg.buffer_connection with (security_barrier = true) as
  select owner, organization_id, channels, updated_at, last_ok_at,
         (secret_enc <> '' or key_source = 'env') as connected,
         case when secret_enc <> '' then 'db' when key_source = 'env' then 'env' else '' end as key_source
    from public.buffer_connections where owner = 'rcg';
grant select on rcg.buffer_connection to rcg_staff;

commit;
