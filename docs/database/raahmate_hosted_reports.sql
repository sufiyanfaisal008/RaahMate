-- Review before applying to the dedicated Raahi Offline Supabase project.
-- No service-role key or public anonymous write privileges.
begin;
create schema if not exists raahi_private;
create or replace function raahi_private.reporter_is_verified() returns boolean
language sql stable security definer set search_path='' as $$
 select exists(select 1 from auth.users where id=auth.uid() and email_confirmed_at is not null and coalesce(is_anonymous,false)=false);
$$;
revoke all on function raahi_private.reporter_is_verified() from public,anon,authenticated;
grant execute on function raahi_private.reporter_is_verified() to authenticated;
-- Do not expose schema/tables or grant general schema access; the policy refers to the function by OID.
create table public.raahmate_hosted_reports (
 user_id uuid not null references auth.users(id) on delete cascade,
 id uuid not null,
 route text not null check(route in ('R1','R2','R3')),
 direction text not null check(direction='OUT'),
 status text not null check(status in ('seats','moderate','crowded','full','delayed','arrived','disrupted')),
 observed_at_ms bigint not null,
 consent boolean not null check(consent),
 created_at timestamptz not null default now(),
 primary key(user_id,id)
);
create unique index raahmate_report_rate_limit on public.raahmate_hosted_reports
 (user_id,route,date_trunc('minute',created_at at time zone 'UTC'));
create index raahmate_report_expiry on public.raahmate_hosted_reports(observed_at_ms);
alter table public.raahmate_hosted_reports enable row level security;
revoke all on public.raahmate_hosted_reports from public,anon,authenticated;
grant select(id,user_id) on public.raahmate_hosted_reports to authenticated;
grant insert(user_id,id,route,direction,status,observed_at_ms,consent) on public.raahmate_hosted_reports to authenticated;
create policy own_verified_report_insert on public.raahmate_hosted_reports for insert to authenticated
 with check(user_id=(select auth.uid()) and (select raahi_private.reporter_is_verified()) and consent
   and observed_at_ms between floor(extract(epoch from now()-interval '30 minutes')*1000)::bigint
                          and floor(extract(epoch from now()+interval '1 minute')*1000)::bigint);
create policy own_verified_report_select on public.raahmate_hosted_reports for select to authenticated
 using(user_id=(select auth.uid()) and (select raahi_private.reporter_is_verified())
   and observed_at_ms>=floor(extract(epoch from now()-interval '30 minutes')*1000)::bigint);
-- The Raahi pilot already uses pg_cron for temporary check-ins. Require it for matching report retention.
-- If cron is not installed, deliberately fail this transaction rather than retain account-linked reports indefinitely.
select cron.schedule('raahmate-hosted-report-expiry','* * * * *',
  $job$delete from public.raahmate_hosted_reports where observed_at_ms<floor(extract(epoch from now()-interval '30 minutes')*1000)::bigint;$job$);
commit;
