-- WarmIntro — Supabase Schema
-- Run this in the Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── Whitelist (early access control)
create table if not exists whitelist (
  email       text primary key,
  active      boolean default true,
  created_at  timestamptz default now()
);

-- Seed the first user
insert into whitelist (email) values ('carlos@paydece.io') on conflict do nothing;

-- ── Contact Lists
create table if not exists contact_lists (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid references auth.users(id) on delete cascade,
  name        text not null,
  description text default '',
  icon        text default '📋',
  color       text default '#3B82F6',
  created_at  timestamptz default now()
);

-- ── Contacts
create table if not exists contacts (
  id                  uuid primary key default uuid_generate_v4(),
  list_id             uuid references contact_lists(id) on delete cascade,
  user_id             uuid references auth.users(id) on delete cascade,
  name                text not null,
  title               text default '',
  company             text default '',
  location            text default '',
  industry            text default '',
  linkedin_url        text default '',
  degree              int default 3 check (degree in (1,2,3)),
  mutual_connections  int default 0,
  status              text default 'not-started' check (status in ('not-started','in-progress','connected','meeting-set','closed')),
  priority            text default 'medium' check (priority in ('high','medium','low')),
  notes               text default '',
  tags                text[] default '{}',
  path_data           jsonb default '{}',
  created_at          timestamptz default now(),
  updated_at          timestamptz default now()
);

-- ── Messages
create table if not exists messages (
  id          uuid primary key default uuid_generate_v4(),
  contact_id  uuid references contacts(id) on delete cascade,
  user_id     uuid references auth.users(id) on delete cascade,
  step        int not null,
  type        text not null check (type in ('intro-ask','warm-message','follow-up','direct')),
  to_name     text not null,
  to_title    text default '',
  subject     text default '',
  body        text default '',
  status      text default 'pending' check (status in ('pending','sent','opened','replied','meeting')),
  days_after  int default 0,
  sent_at     timestamptz,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- ── RLS Policies
alter table contact_lists  enable row level security;
alter table contacts        enable row level security;
alter table messages        enable row level security;

-- Users can only see/edit their own data
create policy "Own lists"     on contact_lists  for all using (auth.uid() = user_id);
create policy "Own contacts"  on contacts        for all using (auth.uid() = user_id);
create policy "Own messages"  on messages        for all using (auth.uid() = user_id);

-- ── Auto-update timestamps
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

create trigger contacts_updated_at before update on contacts
  for each row execute function update_updated_at();
create trigger messages_updated_at before update on messages
  for each row execute function update_updated_at();
