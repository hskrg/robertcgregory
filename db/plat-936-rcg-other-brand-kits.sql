-- PLAT-936: RCG Staff reads the OTHER brands' newest approved brand kits (read-only), so the shared
-- Approve (@hskrg/brand-kit approveBrandKit, check brand-kit.other-brand-topics) and the RCG Social
-- preflight (text.other-brand-line) can check that RCG copy does not carry another brand's names or
-- topic lines. Same rows the platform reads (frontend/lib/staff/brand-strategy/store.ts
-- listOtherApprovedKits): the newest approved kit of every workspace other than rob-referrals.
--
-- DO NOT RUN without Rob's yes. Run once, as the platform database owner, on the platform Postgres
-- (the one behind hskrg.com DATABASE_URL), after db/rcg_staff_role.sql:
--   psql "$PLATFORM_DATABASE_URL" -v ON_ERROR_STOP=1 -f db/plat-936-rcg-other-brand-kits.sql
-- Until it runs, the read fails (permission denied / undefined table), so RCG brand kit Approve and
-- RCG Social Approve / Run preflight are REFUSED with that reason (PLAT-936: fail closed).
--
-- Only the columns the check reads (workspace, title, inputs, strategy JSON, dates); no drafts, no
-- output_md, no created_by. rcg_staff gets SELECT only (no insert, update or delete). Safe to run twice.

begin;

create or replace view rcg.other_brand_kits with (security_barrier = true) as
  select distinct on (workspace_id) id, workspace_id, status, title, inputs, output_json, approved_at, updated_at
    from public.pavilion_brand_kits
   where workspace_id <> 'rob-referrals' and status = 'approved'
   order by workspace_id, approved_at desc nulls last, updated_at desc;
grant select on rcg.other_brand_kits to rcg_staff;

commit;
