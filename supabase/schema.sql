-- Zahlen-Abenteuer: cloud profiles protected by a child PIN.
-- Run this file once in the Supabase SQL Editor.
-- Profiles contain learning progress only. Do not store addresses, e-mail
-- addresses, or other sensitive personal data in `profile_data`.

create extension if not exists pgcrypto;

create table if not exists public.student_profiles (
  id uuid primary key default gen_random_uuid(),
  profile_name text not null check (char_length(profile_name) between 1 and 16),
  pin_hash text not null,
  profile_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.student_profiles enable row level security;
revoke all on table public.student_profiles from anon, authenticated;

-- Device credentials grant access to one learning profile. Binding each
-- credential to the current PIN hash revokes it when the PIN changes.
create table if not exists public.student_profile_devices (
  profile_id uuid not null references public.student_profiles(id) on delete cascade,
  token_hash bytea primary key,
  pin_hash text not null
);
alter table public.student_profile_devices enable row level security;
revoke all on table public.student_profile_devices from anon, authenticated;

create or replace function public.student_profile_credential_matches(p_id uuid, p_pin_hash text, p_credential text)
returns boolean language sql stable set search_path = public, extensions as $$
  select case
    when p_credential ~ '^[0-9]{6,}$' then p_pin_hash = crypt(p_credential, p_pin_hash)
    when p_credential ~ '^device_[0-9a-f]{64}$' then exists (
      select 1 from public.student_profile_devices d
      where d.profile_id = p_id and d.token_hash = digest(p_credential, 'sha256')
        and d.pin_hash = p_pin_hash
    )
    else false
  end;
$$;
revoke all on function public.student_profile_credential_matches(uuid,text,text) from public;

create or replace function public.remember_student_device(p_id uuid, p_pin text)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare
  device_token text := 'device_' || encode(gen_random_bytes(32), 'hex');
  current_pin_hash text;
begin
  if p_pin is null or p_pin !~ '^[0-9]{6,}$' then return null; end if;
  select sp.pin_hash into current_pin_hash from public.student_profiles sp
  where sp.id = p_id and sp.pin_hash = crypt(p_pin, sp.pin_hash);
  if not found then return null; end if;
  delete from public.student_profile_devices d
  where d.profile_id = p_id and d.pin_hash <> current_pin_hash;
  insert into public.student_profile_devices (profile_id, token_hash, pin_hash)
  values (p_id, digest(device_token, 'sha256'), current_pin_hash);
  return device_token;
end;
$$;
revoke all on function public.remember_student_device(uuid,text) from public;
grant execute on function public.remember_student_device(uuid,text) to anon, authenticated;

-- The browser never receives direct access to the table. It may only call the
-- small RPC interface below, which checks the PIN before returning or saving a
-- profile. Use at least a six-digit PIN in the app.
create or replace function public.open_student_profile(p_name text, p_pin text)
returns table (id uuid, profile_data jsonb)
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  if char_length(p_pin) < 6 or p_pin !~ '^[0-9]+$' then
    raise exception 'Die PIN muss mindestens sechs Ziffern haben.';
  end if;

  return query
  select sp.id, sp.profile_data
  from public.student_profiles sp
  where lower(sp.profile_name) = lower(trim(p_name))
    and sp.pin_hash = crypt(p_pin, sp.pin_hash)
  order by sp.updated_at desc
  limit 1;
end;
$$;

-- Only names and avatars are shown while searching. Learning data remains
-- protected and is returned only after the selected profile's PIN is checked.
create or replace function public.find_student_profiles(p_prefix text)
returns table (id uuid, profile_name text, profile_emoji text)
language sql
security definer
set search_path = public
as $$
  select sp.id, sp.profile_name, coalesce(sp.profile_data->>'emoji', '🌟')
  from public.student_profiles sp
  where lower(sp.profile_name) like lower(trim(p_prefix)) || '%'
  order by sp.profile_name
  limit 8;
$$;

create or replace function public.open_student_profile_by_id(p_id uuid, p_pin text)
returns table (id uuid, profile_data jsonb)
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  return query
  select sp.id, sp.profile_data from public.student_profiles sp
  where sp.id = p_id and public.student_profile_credential_matches(sp.id, sp.pin_hash, p_pin);
end;
$$;

create or replace function public.create_student_profile(p_name text, p_pin text, p_profile_data jsonb)
returns uuid
language plpgsql
security definer
set search_path = public, extensions
as $$
declare new_id uuid;
begin
  if char_length(trim(p_name)) not between 1 and 16 then
    raise exception 'Der Profilname muss 1 bis 16 Zeichen haben.';
  end if;
  if char_length(p_pin) < 6 or p_pin !~ '^[0-9]+$' then
    raise exception 'Die PIN muss mindestens sechs Ziffern haben.';
  end if;

  insert into public.student_profiles (profile_name, pin_hash, profile_data)
  values (trim(p_name), crypt(p_pin, gen_salt('bf')), p_profile_data)
  returning student_profiles.id into new_id;
  return new_id;
end;
$$;

create or replace function public.save_student_profile(p_id uuid, p_pin text, p_profile_data jsonb)
returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
begin
  update public.student_profiles
  set profile_data = case
    when profile_data ? 'exerciseDifficulty'
      and coalesce(profile_data #> '{exerciseDifficulty,updatedAt}', '0'::jsonb)
        >= coalesce(p_profile_data #> '{exerciseDifficulty,updatedAt}', '0'::jsonb)
    then jsonb_set(p_profile_data, '{exerciseDifficulty}', profile_data->'exerciseDifficulty')
    else p_profile_data
  end, updated_at = now()
  where id = p_id and public.student_profile_credential_matches(id, pin_hash, p_pin);
  return found;
end;
$$;

revoke all on function public.open_student_profile(text, text) from public;
revoke all on function public.find_student_profiles(text) from public;
revoke all on function public.open_student_profile_by_id(uuid, text) from public;
revoke all on function public.create_student_profile(text, text, jsonb) from public;
revoke all on function public.save_student_profile(uuid, text, jsonb) from public;
grant execute on function public.open_student_profile(text, text) to anon, authenticated;
grant execute on function public.find_student_profiles(text) to anon, authenticated;
grant execute on function public.open_student_profile_by_id(uuid, text) to anon, authenticated;
grant execute on function public.create_student_profile(text, text, jsonb) to anon, authenticated;
grant execute on function public.save_student_profile(uuid, text, jsonb) to anon, authenticated;

-- A teacher keeps the recovery code outside the child's profile. Codes are
-- random, hashed, single-use and never returned by any profile read function.
alter table public.student_profiles add column if not exists recovery_hash text;
alter table public.student_profiles add column if not exists recovery_expires_at timestamptz;
create or replace function public.set_student_recovery_code(p_id uuid, p_pin text, p_code text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
begin
  if p_code is null or p_code !~ '^[0-9a-f]{32}$' then return false; end if;
  update public.student_profiles set recovery_hash=crypt(p_code,gen_salt('bf')), recovery_expires_at=null
  where id=p_id and pin_hash=crypt(p_pin,pin_hash);
  return found;
end;
$$;
create or replace function public.reset_student_password(p_id uuid, p_code text, p_pin text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
begin
  if p_pin is null or p_pin !~ '^[0-9]{6,}$' then return false; end if;
  update public.student_profiles
  set pin_hash=crypt(p_pin,gen_salt('bf')), recovery_hash=null, recovery_expires_at=null, updated_at=now()
  where id=p_id and recovery_hash=crypt(p_code,recovery_hash)
    and (recovery_expires_at is null or recovery_expires_at > now());
  return found;
end;
$$;
revoke all on function public.set_student_recovery_code(uuid,text,text) from public;
revoke all on function public.reset_student_password(uuid,text,text) from public;
grant execute on function public.set_student_recovery_code(uuid,text,text) to anon,authenticated;
grant execute on function public.reset_student_password(uuid,text,text) to anon,authenticated;

-- Set the teacher secret only through the SQL Editor (see SUPABASE_SETUP.md).
create table if not exists public.teacher_reset_settings (
  id boolean primary key default true check (id),
  secret_hash text not null
);
alter table public.teacher_reset_settings enable row level security;
revoke all on table public.teacher_reset_settings from public, anon, authenticated;

create or replace function public.teacher_create_reset_code(p_id uuid, p_secret text)
returns text language plpgsql security definer set search_path = public, extensions as $$
declare code text := ''; random_bytes bytea; i integer;
begin
  if p_secret is null or not exists (
    select 1 from public.teacher_reset_settings
    where secret_hash=crypt(p_secret,secret_hash)
  ) then return null; end if;
  random_bytes := gen_random_bytes(16);
  for i in 0..15 loop
    code := code || (get_byte(random_bytes,i) % 10)::text;
  end loop;
  update public.student_profiles
  set recovery_hash=crypt(code,gen_salt('bf')), recovery_expires_at=now()+interval '24 hours'
  where id=p_id;
  if not found then return null; end if;
  return code;
end;
$$;

create or replace function public.check_student_reset_code(p_id uuid, p_code text)
returns boolean language sql security definer set search_path = public, extensions as $$
  select exists (
    select 1 from public.student_profiles where id=p_id
      and recovery_hash=crypt(p_code,recovery_hash)
      and recovery_expires_at > now()
  );
$$;
revoke all on function public.teacher_create_reset_code(uuid,text) from public;
revoke all on function public.check_student_reset_code(uuid,text) from public;
grant execute on function public.teacher_create_reset_code(uuid,text) to anon,authenticated;
grant execute on function public.check_student_reset_code(uuid,text) to anon,authenticated;

-- Teacher-only directory: kept separate from the child's local profile picker.
create or replace function public.teacher_list_profiles(p_secret text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
begin
  if p_secret is null or not exists (
    select 1 from public.teacher_reset_settings where secret_hash=crypt(p_secret,secret_hash)
  ) then raise exception 'Ungültiger Lehrpersonen-Schlüssel'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object(
    'id',sp.id,'profile_name',sp.profile_name,'profile_data',sp.profile_data,'updated_at',sp.updated_at
  ) order by lower(sp.profile_name),sp.id),'[]'::jsonb) from public.student_profiles sp);
end;
$$;

-- Patch only teacher-managed fields, preserving the current learning progress.
create or replace function public.teacher_update_profile(p_id uuid,p_secret text,p_patch jsonb)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
begin
  if p_secret is null or not exists (
    select 1 from public.teacher_reset_settings where secret_hash=crypt(p_secret,secret_hash)
  ) then return false; end if;
  if p_patch is null or jsonb_typeof(p_patch)<>'object' then return false; end if;
  if exists (select 1 from jsonb_object_keys(p_patch) as keys(key) where key not in ('assignment','minusPractice','exerciseDifficulty')) then return false; end if;
  update public.student_profiles set profile_data=profile_data || p_patch,updated_at=now() where id=p_id;
  return found;
end;
$$;
revoke all on function public.teacher_list_profiles(text) from public;
revoke all on function public.teacher_update_profile(uuid,text,jsonb) from public;
grant execute on function public.teacher_list_profiles(text) to anon,authenticated;
grant execute on function public.teacher_update_profile(uuid,text,jsonb) to anon,authenticated;
