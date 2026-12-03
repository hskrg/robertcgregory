-- PLAT-845 / PLAT-774: the shared video render queue (@hskrg/social render-queue.ts).
-- One table per brand database (Business Rocket incl. FCW and CFJC workspaces, Pavilion, AuraFlux,
-- platform for RCG), same shape everywhere. Idempotent. Never run from an agent session: Rob
-- approves it per database (prod-migration rule: dry run, this SQL shown, Rob's yes).
-- Until it exists, renderQueueTableReady() is false and a brand renders inline as before.
create table if not exists hskrg_social_render_jobs (
  id text primary key,
  brand text not null,
  workspace_id text not null,
  post_id text not null,
  post_ids jsonb not null default '[]'::jsonb,
  group_key text not null,
  kind text not null default 'short' check (kind in ('short', 'long')),
  status text not null default 'queued' check (status in ('queued', 'running', 'done', 'failed', 'canceled')),
  attempts int not null default 0,
  max_attempts int not null default 4,
  run_after timestamptz not null default now(),
  lease_token text,
  lease_until timestamptz,
  last_error text,
  voice_chars int not null default 0,
  result jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  finished_at timestamptz
);

-- One live job per pack: a second fill run never renders the same Short twice.
create unique index if not exists hskrg_social_render_jobs_live_group
  on hskrg_social_render_jobs (brand, workspace_id, group_key)
  where status in ('queued', 'running');

-- The worker's claim (due jobs, oldest first).
create index if not exists hskrg_social_render_jobs_due
  on hskrg_social_render_jobs (status, run_after);

-- Staff Social progress and the monthly voice estimate.
create index if not exists hskrg_social_render_jobs_ws_created
  on hskrg_social_render_jobs (brand, workspace_id, created_at desc);
