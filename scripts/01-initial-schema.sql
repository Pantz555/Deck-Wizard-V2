-- 1. Create a table for public user profiles
create table users (
  id uuid references auth.users not null primary key,
  full_name text,
  avatar_url text,
  business_name text,
  business_type text
);

-- 2. Set up Row Level Security (RLS)
-- See https://supabase.com/docs/guides/auth/row-level-security
alter table users enable row level security;
create policy "Public profiles are viewable by everyone." on users for select using (true);
create policy "Users can insert their own profile." on users for insert with check (auth.uid() = id);
create policy "Users can update own profile." on users for update using (auth.uid() = id);

-- 3. Create a table for user projects
create table projects (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  name text not null,
  subdomain text unique,
  custom_domain text unique,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table projects enable row level security;
create policy "Users can view their own projects." on projects for select using (auth.uid() = user_id);
create policy "Users can create projects." on projects for insert with check (auth.uid() = user_id);
create policy "Users can update their own projects." on projects for update using (auth.uid() = user_id);

-- 4. Create a table for website components
create table website_components (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references projects on delete cascade not null,
  type text not null, -- e.g., 'hero', 'services', 'gallery'
  content jsonb,
  "order" integer not null
);

alter table website_components enable row level security;
create policy "Users can view their project components." on website_components for select using (
  auth.uid() = (select user_id from projects where id = project_id)
);
-- Add insert, update, delete policies as needed

-- 5. Create a bucket for website assets (images, etc.)
insert into storage.buckets (id, name, public)
values ('website_assets', 'website_assets', true);

create policy "Website assets are publicly accessible." on storage.objects for select using ( bucket_id = 'website_assets' );
create policy "Anyone can upload an avatar." on storage.objects for insert with check ( bucket_id = 'website_assets' );
-- You would likely want to restrict insert/update access to authenticated users
