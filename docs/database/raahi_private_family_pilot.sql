create schema if not exists raahi_private;
revoke all on schema raahi_private from public, anon, authenticated;
create table raahi_private.circles (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null references auth.users(id) on delete cascade,
 title text not null check (length(title) between 1 and 60),
 created_at timestamptz not null default now()
);
create table raahi_private.members (
 user_id uuid primary key references auth.users(id) on delete cascade,
 circle_id uuid not null references raahi_private.circles(id) on delete cascade,
 joined_at timestamptz not null default now(),
 share_until timestamptz, last_update timestamptz,
 lat numeric(6,3), lon numeric(6,3),
 check (lat between -90 and 90), check (lon between -180 and 180),
 check ((lat is null)=(lon is null))
);
create index raahi_members_circle on raahi_private.members(circle_id);
create table raahi_private.invites (
 id uuid primary key default gen_random_uuid(),
 circle_id uuid not null references raahi_private.circles(id) on delete cascade,
 target_email text not null check(length(target_email) between 3 and 254),
 token_hash bytea not null unique,
 expires_at timestamptz not null default(now()+interval '1 day'),
 used_at timestamptz
);
create index raahi_invites_circle on raahi_private.invites(circle_id);
alter table raahi_private.circles enable row level security;
alter table raahi_private.members enable row level security;
alter table raahi_private.invites enable row level security;
revoke all on all tables in schema raahi_private from public,anon,authenticated;
create or replace function public.raahi_family_action(action text, payload jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
 u uuid := auth.uid(); email_address text; cid uuid; is_owner boolean:=false;
 circle_title text; code text; target text; created uuid; inv raahi_private.invites%rowtype;
 result jsonb; latitude numeric; longitude numeric; changed integer;
begin
 select lower(email) into email_address from auth.users where id=u and email_confirmed_at is not null;
 if u is null or email_address is null then raise exception 'Verified account required' using errcode='42501'; end if;
 -- Serialize each account's membership transitions and never accept an identity supplied by the client.
 perform pg_advisory_xact_lock(hashtextextended(u::text,0));
 select m.circle_id,c.owner_id=u into cid,is_owner from raahi_private.members m join raahi_private.circles c on c.id=m.circle_id where m.user_id=u;
 if action='create' then
   if cid is not null then raise exception 'Leave the current circle first'; end if;
   circle_title:=left(trim(coalesce(payload->>'title','')),60);
   if length(circle_title)=0 then raise exception 'Enter a circle name'; end if;
   insert into raahi_private.circles(owner_id,title) values(u,circle_title) returning id into cid;
   insert into raahi_private.members(user_id,circle_id) values(u,cid);
 elsif action='accept' then
   if cid is not null then raise exception 'Leave the current circle first'; end if;
   code:=trim(coalesce(payload->>'code',''));
   if length(code)<>36 then raise exception 'Invalid or expired invitation'; end if;
   select * into inv from raahi_private.invites i where i.token_hash=sha256(convert_to(code,'UTF8')) and i.target_email=email_address and i.used_at is null and i.expires_at>now() for update;
   if not found then raise exception 'Invalid or expired invitation'; end if;
   perform 1 from raahi_private.circles where id=inv.circle_id for update;
   if (select count(*) from raahi_private.members where circle_id=inv.circle_id)>=8 then raise exception 'Circle is full'; end if;
   insert into raahi_private.members(user_id,circle_id) values(u,inv.circle_id);
   update raahi_private.invites set used_at=now() where id=inv.id;
   cid:=inv.circle_id;
 elsif action <> 'status' then
   if cid is null then raise exception 'Join a circle first'; end if;
   perform 1 from raahi_private.circles where id=cid for update;
   -- Membership may have been removed while waiting for the circle lock.
   if not exists(select 1 from raahi_private.members where user_id=u and circle_id=cid) then raise exception 'Circle membership ended'; end if;
   if action='invite' then
      if not is_owner then raise exception 'Only the circle owner can invite' using errcode='42501'; end if;
      target:=lower(trim(coalesce(payload->>'email','')));
      if length(target)>254 or target !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' or target=email_address then raise exception 'Enter a different valid email'; end if;
      if (select count(*) from raahi_private.invites where circle_id=cid and used_at is null and expires_at>now())>=8 then raise exception 'Too many active invites'; end if;
      code:=gen_random_uuid()::text;
      insert into raahi_private.invites(circle_id,target_email,token_hash) values(cid,target,sha256(convert_to(code,'UTF8'))) returning id into created;
   elsif action='revoke_invite' then
      if not is_owner then raise exception 'Only the owner can revoke' using errcode='42501'; end if;
      update raahi_private.invites set expires_at=now() where circle_id=cid and id=(payload->>'id')::uuid and used_at is null;
   elsif action='start' then
      update raahi_private.members set share_until=now()+interval '1 hour',lat=null,lon=null,last_update=null where user_id=u and circle_id=cid;
   elsif action='checkin' then
      latitude:=(payload->>'lat')::numeric; longitude:=(payload->>'lon')::numeric;
      if latitude is null or longitude is null or latitude not between -90 and 90 or longitude not between -180 and 180 then raise exception 'Invalid location'; end if;
      update raahi_private.members set lat=round(latitude,3),lon=round(longitude,3),last_update=now() where user_id=u and circle_id=cid and share_until>now();
      get diagnostics changed=row_count;
      if changed<>1 then raise exception 'Turn on sharing first'; end if;
   elsif action='stop' then
      update raahi_private.members set share_until=null,lat=null,lon=null,last_update=null where user_id=u and circle_id=cid;
   elsif action='remove' then
      if not is_owner or (payload->>'id')::uuid=u then raise exception 'Only the owner can remove another member' using errcode='42501'; end if;
      delete from raahi_private.members where circle_id=cid and user_id=(payload->>'id')::uuid;
   elsif action='leave' then
      if is_owner then raise exception 'Owner cannot leave; close the circle instead'; end if;
      delete from raahi_private.members where user_id=u and circle_id=cid;
      cid:=null;
   elsif action='close' then
      if not is_owner then raise exception 'Only the owner can close a circle' using errcode='42501'; end if;
      delete from raahi_private.circles where id=cid and owner_id=u;
      cid:=null;
   else raise exception 'Unknown family action';
   end if;
 end if;
 -- Return only data scoped to current membership; expired/stale coordinates never leave database.
 if cid is null then return jsonb_build_object('circle',null,'members','[]'::jsonb,'invites','[]'::jsonb); end if;
 select jsonb_build_object('circle',jsonb_build_object('id',c.id,'title',c.title,'owner',c.owner_id=u),'members',
 coalesce((select jsonb_agg(jsonb_build_object('id',m.user_id,'name',coalesce(nullif(p.display_name,''),'Member'),'self',m.user_id=u,'owner',m.user_id=c.owner_id,'sharing',coalesce(m.share_until>now(),false),'shareUntil',case when m.share_until>now() then m.share_until end,'lastUpdate',case when m.share_until>now() and m.last_update>now()-interval '2 minutes' then m.last_update end,'lat',case when m.share_until>now() and m.last_update>now()-interval '2 minutes' then m.lat end,'lon',case when m.share_until>now() and m.last_update>now()-interval '2 minutes' then m.lon end) order by m.joined_at) from raahi_private.members m left join public.raahi_profiles p on p.id=m.user_id where m.circle_id=c.id),'[]'::jsonb),
 'invites',case when c.owner_id=u then coalesce((select jsonb_agg(jsonb_build_object('id',i.id,'email',i.target_email,'expiresAt',i.expires_at)) from raahi_private.invites i where i.circle_id=c.id and i.used_at is null and i.expires_at>now()),'[]'::jsonb) else '[]'::jsonb end)
 into result from raahi_private.circles c where c.id=cid and exists(select 1 from raahi_private.members where circle_id=cid and user_id=u);
 if result is null then return jsonb_build_object('circle',null,'members','[]'::jsonb,'invites','[]'::jsonb); end if;
 if action='invite' then result:=result||jsonb_build_object('inviteCode',code); end if;
 return result;
end $$;
revoke all on function public.raahi_family_action(text,jsonb) from public,anon,authenticated;
grant execute on function public.raahi_family_action(text,jsonb) to authenticated;
