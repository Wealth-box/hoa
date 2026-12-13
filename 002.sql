create table videos(id uuid primary key default gen_random_uuid(), youtube_id text unique not null check(youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
 title text not null, description text not null default '', category text not null, featured boolean not null default false, created_at timestamptz default now());
create table messages(id uuid primary key default gen_random_uuid(), name text not null check(length(name)<=120), email text not null check(length(email)<255),
 topic text not null check(length(topic)<=60), subject text not null check(length(subject)<=200), message text not null check(length(message)<=5000), created_at timestamptz default now());
alter table videos enable row level security; alter table messages enable row level security;
grant select on videos to anon,authenticated;
grant insert,update,delete on videos to authenticated;
grant insert on messages to anon,authenticated;
grant select on messages to authenticated;
create policy read on videos for select using(true);
create policy staff on videos for all using(staff_role() is not null) with check(staff_role() is not null);
create policy send on messages for insert with check(true);
create policy admin_read on messages for select using(staff_role()='admin');
