-- PLAT-871 line 6: RCG Staff Notifications, muted alerts. One row per muted alert id.
--
-- What it adds: one new table, rcg.notification_mutes, and rights on it for rcg_staff.
--   - select, insert, update only. No DELETE (rcg_staff never has it): "Unmute" stamps unmuted_at
--     with an UPDATE and keeps the row; muting the same alert again clears the stamp.
--   - A row holds the alert id, a fingerprint of the alert's content (so the mute lifts on its own
--     when the alert changes), the required note, who muted it, when, and an optional until-date.
--     No secret and no customer data: alert ids and titles only.
--
-- Nothing else changes: no existing table, view, row or role is touched, and nothing is dropped.
-- Safe to run twice (if not exists; grant is idempotent).
--
-- Run once on the platform database as the owner, after the dry run
-- (node scripts/plat-871-notification-mutes-dry-run.mjs postgres://localhost/...) and Rob's yes:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f db/plat-871-rcg-notification-mutes.sql
-- Check afterwards:
--   select column_name from information_schema.columns
--    where table_schema = 'rcg' and table_name = 'notification_mutes' order by ordinal_position;
--   select has_table_privilege('rcg_staff', 'rcg.notification_mutes', 'select, insert, update') as can_write,
--          has_table_privilege('rcg_staff', 'rcg.notification_mutes', 'delete') as can_delete;

create table if not exists rcg.notification_mutes (
  id text primary key,
  workspace_id text not null default 'rob-referrals' check (workspace_id = 'rob-referrals'),
  fingerprint text not null,
  note text not null check (char_length(note) between 3 and 500),
  muted_by text not null,
  muted_at timestamptz not null default now(),
  until timestamptz,
  unmuted_at timestamptz,
  unmuted_by text
);

comment on table rcg.notification_mutes is 'PLAT-871: muted RCG Staff alerts (workspace rob-referrals). Unmute sets unmuted_at; the app keeps every row.';
comment on column rcg.notification_mutes.fingerprint is 'Fingerprint of the alert content when it was muted. A different fingerprint means the alert changed, so the mute no longer applies.';

grant select, insert, update on rcg.notification_mutes to rcg_staff;
