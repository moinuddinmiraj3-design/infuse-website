-- Infuse Fragrance database. Run once in the Supabase SQL editor (or via the connector).

-- One row per customer, created when they sign up.
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null default '',
  phone text not null default '',
  district text not null default '',
  address text not null default '',
  updated_at timestamptz not null default now()
);

-- Every order placed on the site. user_id is empty for guest orders.
create table if not exists public.orders (
  id text primary key,
  user_id uuid references auth.users on delete set null,
  name text not null,
  phone text not null,
  district text not null,
  address text not null,
  note text not null default '',
  lines jsonb not null,
  subtotal integer not null,
  delivery_charge integer not null,
  total integer not null,
  status text not null default 'placed',
  created_at timestamptz not null default now()
);

create index if not exists orders_user_id_idx on public.orders (user_id);

alter table public.profiles enable row level security;
alter table public.orders enable row level security;

-- Customers can read and change only their own profile.
create policy "own profile read" on public.profiles for select to authenticated using ((select auth.uid()) = id);
create policy "own profile insert" on public.profiles for insert to authenticated with check ((select auth.uid()) = id);
create policy "own profile update" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Anyone can place an order; a signed-in customer can only attach it to themselves.
create policy "place order" on public.orders for insert to anon, authenticated
  with check (user_id is null or (select auth.uid()) = user_id);
-- Customers see only their own orders. Guests can't read orders back.
create policy "own orders read" on public.orders for select to authenticated using ((select auth.uid()) = user_id);

-- Make a profile automatically when someone signs up, using the name and phone from the form.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, name, phone)
  values (new.id, coalesce(new.raw_user_meta_data->>'name', ''), coalesce(new.raw_user_meta_data->>'phone', ''));
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
