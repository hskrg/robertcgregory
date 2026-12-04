-- PLAT-871 line 10: the RCG Social competitors watchlist (notes only).
-- One new table. Nothing existing is touched, no rows are written, safe to run twice.
-- rcg_staff gets select, insert, update. No DELETE: Remove stamps removed_at.

create table if not exists rcg.social_competitors (
  id text primary key,
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  platform text not null check (platform in ('linkedin', 'facebook', 'instagram', 'tiktok', 'youtube', 'x', 'other')),
  handle text not null check (char_length(handle) between 1 and 120),
  notes text not null default '' check (char_length(notes) <= 2000),
  added_by text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  removed_at timestamptz,
  removed_by text
);

create unique index if not exists social_competitors_platform_handle_uidx
  on rcg.social_competitors (platform, lower(handle));

comment on table rcg.social_competitors is 'PLAT-871: accounts I watch from the RCG Social desk (workspace rob-referrals). Notes only. removed_at = taken off the list; the row stays.';

grant select, insert, update on rcg.social_competitors to rcg_staff;
