-- Брони подарков. Таблица закрыта, доступ только через три функции.
create table if not exists public.reservations (
  gift_id text primary key check (gift_id ~ '^[a-z0-9-]{1,40}$'),
  token_hash text not null,
  created_at timestamptz not null default now()
);
alter table public.reservations enable row level security;
revoke all on public.reservations from anon, authenticated;

-- какие подарки существуют (чтобы нельзя было забронировать выдуманное)
create table if not exists public.gifts (id text primary key);
alter table public.gifts enable row level security;
revoke all on public.gifts from anon, authenticated;
insert into public.gifts(id) values
 ('charger'),('patchwork'),('star-planner'),('white-planner'),('gta'),('tundra'),
 ('pencil-metal'),('socks'),('oral-b'),('fountain-pen'),('seneca'),('tomorrow'),
 ('knife'),('snow-dog'),('penac'),('dryer'),('beasts'),('punch'),('cartridges')
on conflict do nothing;

create or replace function public.wl_list() returns setof text
language sql stable security definer set search_path = '' as
$$ select gift_id from public.reservations $$;

-- true = забронировано этим телефоном, false = кто-то успел раньше
create or replace function public.wl_reserve(p_gift text, p_token text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare h text := encode(sha256(convert_to(p_token,'UTF8')),'hex');
begin
  if p_token is null or length(p_token) not between 20 and 100
     or not exists (select 1 from public.gifts where id = p_gift) then
    raise exception 'bad request';
  end if;
  insert into public.reservations(gift_id, token_hash) values (p_gift, h) on conflict do nothing;
  return exists (select 1 from public.reservations where gift_id = p_gift and token_hash = h);
end $$;

-- снять бронь может только тот телефон, который её поставил
create or replace function public.wl_release(p_gift text, p_token text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.reservations where gift_id = p_gift
    and token_hash = encode(sha256(convert_to(p_token,'UTF8')),'hex');
  return found;
end $$;

revoke all on function public.wl_list(), public.wl_reserve(text,text), public.wl_release(text,text) from public;
grant execute on function public.wl_list(), public.wl_reserve(text,text), public.wl_release(text,text) to anon;
notify pgrst, 'reload schema';
