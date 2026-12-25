-- Run after reviewed migration, in the dedicated test project. Synthetic-only; all changes roll back.
begin;
insert into auth.users(id,aud,role,email,email_confirmed_at,created_at,updated_at) values
('f4000000-0000-4000-8000-000000000001','authenticated','authenticated','report-owner-fixture@example.invalid',now(),now(),now()),
('f4000000-0000-4000-8000-000000000002','authenticated','authenticated','report-other-fixture@example.invalid',now(),now(),now()),
('f4000000-0000-4000-8000-000000000003','authenticated','authenticated','report-unverified-fixture@example.invalid',null,now(),now());
set local role authenticated;
do $$
declare
 owner_id uuid:='f4000000-0000-4000-8000-000000000001';
 other_id uuid:='f4000000-0000-4000-8000-000000000002';
 unverified_id uuid:='f4000000-0000-4000-8000-000000000003';
 report_id uuid:='f4000000-0000-4000-8000-000000000010';
 now_ms bigint:=floor(extract(epoch from now())*1000)::bigint;
 changed integer; denied boolean;
begin
 perform set_config('request.jwt.claim.sub',owner_id::text,true);
 insert into public.raahmate_hosted_reports(user_id,id,route,direction,status,observed_at_ms,consent)
 values(owner_id,report_id,'R1','OUT','moderate',now_ms,true);
 if not exists(select id from public.raahmate_hosted_reports where id=report_id) then raise exception 'Owner receipt missing'; end if;
 insert into public.raahmate_hosted_reports(user_id,id,route,direction,status,observed_at_ms,consent)
 values(owner_id,report_id,'R1','OUT','moderate',now_ms,true) on conflict(user_id,id) do nothing;
 get diagnostics changed=row_count; if changed<>0 then raise exception 'Duplicate receipt unexpectedly wrote';end if;
 denied:=false;begin insert into public.raahmate_hosted_reports(user_id,id,route,direction,status,observed_at_ms,consent) values(owner_id,gen_random_uuid(),'R1','OUT','moderate',now_ms,true);exception when unique_violation then denied:=true;end;
 if not denied then raise exception 'Rate limit bypass';end if;
 denied:=false;begin insert into public.raahmate_hosted_reports(user_id,id,route,direction,status,observed_at_ms,consent) values(other_id,gen_random_uuid(),'R2','OUT','moderate',now_ms,true);exception when insufficient_privilege then denied:=true;end;
 if not denied then raise exception 'Cross-owner insert accepted';end if;
 denied:=false;begin insert into public.raahmate_hosted_reports(user_id,id,route,direction,status,observed_at_ms,consent) values(owner_id,gen_random_uuid(),'R2','OUT','moderate',now_ms-31*60*1000,true);exception when insufficient_privilege then denied:=true;end;
 if not denied then raise exception 'Expired report accepted';end if;
 denied:=false;begin insert into public.raahmate_hosted_reports(user_id,id,route,direction,status,observed_at_ms,consent) values(owner_id,gen_random_uuid(),'R2','OUT','moderate',now_ms,false);exception when insufficient_privilege or check_violation then denied:=true;end;
 if not denied then raise exception 'Missing consent accepted';end if;
 perform set_config('request.jwt.claim.sub',other_id::text,true);
 if exists(select id from public.raahmate_hosted_reports where id=report_id) then raise exception 'Other account accessed owner';end if;
 perform set_config('request.jwt.claim.sub',unverified_id::text,true);
 denied:=false;begin insert into public.raahmate_hosted_reports(user_id,id,route,direction,status,observed_at_ms,consent) values(unverified_id,gen_random_uuid(),'R2','OUT','moderate',now_ms,true);exception when insufficient_privilege then denied:=true;end;
 if not denied then raise exception 'Unverified account accepted';end if;
end $$;
reset role;
set local role anon;
do $$ begin
 begin perform id from public.raahmate_hosted_reports;raise exception 'Anonymous read accepted';exception when insufficient_privilege then null;end;
end $$;
reset role;
rollback;
select 'PASS: synthetic owner write/read, duplicate idempotency, rate limit, ownership, expiration, consent, unverified and anonymous denial; rolled back' as result;
