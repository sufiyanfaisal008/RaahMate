create or replace function raahi_private.ensure_verified_profile() returns trigger
language plpgsql security definer set search_path='' as $$
declare chosen_name text;
begin
  if new.email_confirmed_at is null then return new; end if;
  chosen_name:=left(trim(coalesce(new.raw_user_meta_data->>'display_name','')),60);
  if chosen_name='' then chosen_name:='Raahi member (complete profile)'; end if;
  insert into public.raahi_profiles(id,display_name,language)
  values(new.id,chosen_name,'en') on conflict(id) do nothing;
  return new;
end $$;
revoke all on function raahi_private.ensure_verified_profile() from public,anon,authenticated;
create trigger raahi_verified_profile_insert after insert on auth.users
for each row when(new.email_confirmed_at is not null)
execute function raahi_private.ensure_verified_profile();
create trigger raahi_verified_profile_confirmation after update of email_confirmed_at on auth.users
for each row when(old.email_confirmed_at is null and new.email_confirmed_at is not null)
execute function raahi_private.ensure_verified_profile();
