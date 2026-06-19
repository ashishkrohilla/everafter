-- 1. Create a table for user profiles linked to auth.users
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  phone text,
  company text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS) on profiles
alter table public.profiles enable row level security;

create policy "Users can view their own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update their own profile" on public.profiles
  for update using (auth.uid() = id);

-- Trigger to automatically create a profile when a user registers
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, phone, company)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'phone', ''),
    coalesce(new.raw_user_meta_data->>'company', '')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Create a table for bookings
create table public.bookings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  event_name text not null,
  event_date timestamp with time zone not null,
  status text not null default 'Pending' check (status in ('Pending', 'Confirmed', 'Under Review')),
  guest_count integer check (guest_count > 0),
  budget numeric check (budget >= 0),
  package_name text,
  amount numeric not null check (amount >= 0),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on bookings
alter table public.bookings enable row level security;

create policy "Users can view their own bookings" on public.bookings
  for select using (auth.uid() = user_id);

create policy "Users can insert their own bookings" on public.bookings
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own bookings" on public.bookings
  for update using (auth.uid() = user_id);

-- 3. Create a table for processed photo studio assets
create table public.photos (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  original_url text not null,
  processed_url text,
  process_type text check (process_type in ('enhance', 'removeBg')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on photos
alter table public.photos enable row level security;

create policy "Users can view their own photos" on public.photos
  for select using (auth.uid() = user_id);

create policy "Users can insert their own photos" on public.photos
  for insert with check (auth.uid() = user_id);
