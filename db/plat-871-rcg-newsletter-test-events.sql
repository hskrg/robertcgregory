-- PLAT-871: let "Send test to me" on the RCG Nurture desk leave a test_sent row with no subscriber.
--
-- What it changes: one column rule on one existing table, rcg.newsletter_email_events.
--   - subscriber_id may be empty, but ONLY on a test_sent row (a new check keeps every other event
--     tied to a subscriber, exactly as today).
-- Why: a test to my own address has no subscriber and must not create one. Until this runs the
-- test still sends; it just leaves no row in the event log.
--
-- Nothing else changes: no table is added or dropped, no row is written, changed or removed, no
-- grant changes (rcg_staff keeps select and insert on events; still no update, delete or truncate).
-- Rows already there all have a subscriber, so the new check passes on them. Safe to run twice.
--
-- Run once on the platform database as the owner, after the dry run
-- (node scripts/plat-871-newsletter-test-events-dry-run.mjs postgres://localhost/...) and Rob's yes:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f db/plat-871-rcg-newsletter-test-events.sql
-- Check afterwards:
--   select is_nullable from information_schema.columns
--    where table_schema = 'rcg' and table_name = 'newsletter_email_events' and column_name = 'subscriber_id';
--   select conname from pg_constraint where conname = 'newsletter_email_events_subscriber_or_test';

alter table rcg.newsletter_email_events alter column subscriber_id drop not null;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'newsletter_email_events_subscriber_or_test' and conrelid = 'rcg.newsletter_email_events'::regclass) then
    alter table rcg.newsletter_email_events
      add constraint newsletter_email_events_subscriber_or_test check (subscriber_id is not null or event_type = 'test_sent');
  end if;
end $$;

comment on column rcg.newsletter_email_events.subscriber_id is 'PLAT-871: the subscriber the event is about. Empty only on a test_sent row from Send test to me (my own address, no subscriber).';
