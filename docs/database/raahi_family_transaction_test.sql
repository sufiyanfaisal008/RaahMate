begin;
insert into auth.users(id,aud,role,email,email_confirmed_at,created_at,updated_at) values
('f1000000-0000-4000-8000-000000000001','authenticated','authenticated','owner-fixture@example.invalid',now(),now(),now()),
('f1000000-0000-4000-8000-000000000002','authenticated','authenticated','member-fixture@example.invalid',now(),now(),now()),
('f1000000-0000-4000-8000-000000000003','authenticated','authenticated','outsider-fixture@example.invalid',now(),now(),now());
set local role authenticated;
do $$
declare r jsonb; code text; refused boolean;
begin
 perform set_config('request.jwt.claim.sub','f1000000-0000-4000-8000-000000000001',true);
 r:=public.raahi_family_action('create','{"title":"Fixture circle"}');
 if not (r->'circle'->>'owner')::boolean then raise exception 'Owner test failed'; end if;
 r:=public.raahi_family_action('invite','{"email":"member-fixture@example.invalid"}'); code:=r->>'inviteCode';
 if length(code)<>36 then raise exception 'Invite failed'; end if;
 perform set_config('request.jwt.claim.sub','f1000000-0000-4000-8000-000000000003',true);
 refused:=false; begin perform public.raahi_family_action('accept',jsonb_build_object('code',code)); exception when others then refused:=true; end;
 if not refused then raise exception 'Wrong-email invite accepted'; end if;
 r:=public.raahi_family_action('status');
 if r->'circle'<>'null'::jsonb then raise exception 'Outsider accessed circle'; end if;
 perform set_config('request.jwt.claim.sub','f1000000-0000-4000-8000-000000000002',true);
 r:=public.raahi_family_action('accept',jsonb_build_object('code',code));
 if jsonb_array_length(r->'members')<>2 then raise exception 'Membership did not join'; end if;
 refused:=false; begin perform public.raahi_family_action('checkin','{"lat":24.88,"lon":67.07}'); exception when others then refused:=true; end;
 if not refused then raise exception 'Consent bypass'; end if;
 perform public.raahi_family_action('start');
 r:=public.raahi_family_action('checkin','{"lat":24.881234,"lon":67.071234}');
 if not exists(select 1 from jsonb_array_elements(r->'members') m where (m->>'self')::boolean and (m->>'lat')::numeric=24.881) then raise exception 'Check-in missing/rounding failure'; end if;
 refused:=false; begin perform public.raahi_family_action('remove','{"id":"f1000000-0000-4000-8000-000000000001"}'); exception when others then refused:=true; end;
 if not refused then raise exception 'Member removed owner'; end if;
 perform set_config('request.jwt.claim.sub','f1000000-0000-4000-8000-000000000001',true);
 r:=public.raahi_family_action('status');
 if not exists(select 1 from jsonb_array_elements(r->'members') m where not (m->>'self')::boolean and (m->>'lat')::numeric=24.881) then raise exception 'Owner cannot view approved checkin'; end if;
 perform set_config('request.jwt.claim.sub','f1000000-0000-4000-8000-000000000002',true);
 perform public.raahi_family_action('stop');
 perform set_config('request.jwt.claim.sub','f1000000-0000-4000-8000-000000000001',true);
 r:=public.raahi_family_action('status');
 if exists(select 1 from jsonb_array_elements(r->'members') m where m->>'lat' is not null) then raise exception 'Revocation failed'; end if;
 perform public.raahi_family_action('remove','{"id":"f1000000-0000-4000-8000-000000000002"}');
 perform set_config('request.jwt.claim.sub','f1000000-0000-4000-8000-000000000002',true);
 r:=public.raahi_family_action('status'); if r->'circle'<>'null'::jsonb then raise exception 'Removed member still has access'; end if;
 refused:=false; begin perform public.raahi_family_action('accept',jsonb_build_object('code',code)); exception when others then refused:=true; end;
 if not refused then raise exception 'Invite replay'; end if;
end $$;
reset role;
rollback;
select 'PASS: transactional synthetic fixtures: owner, email-bound invite, outsider denial, consent, rounded location, owner-only remove, revocation, removal and replay' as result;
