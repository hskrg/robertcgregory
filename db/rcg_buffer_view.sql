-- PLAT-612: RCG Staff reads the status of RCG's own Buffer login (owner 'rcg'). Status only.
--
-- DO NOT RUN without Rob's yes. Run once, as the platform database owner, on the platform Postgres
-- (the one behind hskrg.com DATABASE_URL), after db/rcg_staff_role.sql:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -f db/rcg_buffer_view.sql
-- Until it runs, RCG Staff shows the Buffer status from BUFFER_API_KEY_RCG presence only.
--
-- The view exposes owner 'rcg' only and never the secret_enc column: `connected` is a boolean.
-- Nothing here changes an existing row or another role's rights. The two table statements are the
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

create or replace view rcg.buffer_connection with (security_barrier = true) as
  select owner, organization_id, channels, updated_at, last_ok_at, (secret_enc <> '') as connected
    from public.buffer_connections where owner = 'rcg';
grant select on rcg.buffer_connection to rcg_staff;

commit;
