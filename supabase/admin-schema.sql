-- Run in your own Supabase SQL editor. Never expose service-role keys in browser code.
create table if not exists public.admin_members (
 user_id uuid primary key references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
alter table public.admin_members enable row level security;
-- Membership checks are allowed only for the current signed-in user.
create policy "Admins can verify own membership" on public.admin_members for select to authenticated using (user_id = (select auth.uid()));
-- No insert/update/delete policies: admins cannot grant themselves admin status.
-- Provision a verified identity in Supabase Auth, then manually insert its UUID:
-- insert into public.admin_members(user_id) values ('REPLACE-WITH-VERIFIED-USER-UUID');
