create table profiles(id uuid primary key references auth.users on delete cascade, role text not null check(role in('admin','editor')));
create table categories(id serial primary key, name text not null, slug text unique not null, position int default 0);
create table articles(id uuid primary key default gen_random_uuid(), title text not null, slug text unique not null check(slug ~ '^[a-z0-9-]+$'),
 excerpt text not null, body text not null, sources text not null default '', author_name text not null, category_id int not null references categories,
 image_url text, image_alt text, status text not null default 'draft' check(status in('draft','published')), featured boolean not null default false,
 published_at timestamptz, created_at timestamptz default now(), check(status='draft' or length(trim(sources))>0));
create table subscribers(email text primary key check(email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' and length(email)<255), created_at timestamptz default now());

create function stamp() returns trigger language plpgsql as $$ begin
 if new.status='published' and new.published_at is null then new.published_at=now(); end if; return new; end $$;
create trigger stamp before insert or update on articles for each row execute function stamp();
create function staff_role() returns text language sql stable security definer set search_path=public as $$ select role from profiles where id=auth.uid() $$;

alter table profiles enable row level security; alter table categories enable row level security;
alter table articles enable row level security; alter table subscribers enable row level security;
grant select on categories,articles to anon,authenticated;
grant select on profiles,subscribers to authenticated;
grant insert on subscribers to anon,authenticated;
grant insert,update,delete on articles,categories to authenticated;
grant usage on sequence categories_id_seq to authenticated;
create policy own on profiles for select using(id=auth.uid());
create policy read on categories for select using(true);
create policy manage on categories for all using(staff_role()='admin') with check(staff_role()='admin');
create policy read on articles for select using(status='published' or staff_role() is not null);
create policy add on articles for insert with check(staff_role() is not null);
create policy change on articles for update using(staff_role() is not null) with check(staff_role() is not null);
create policy remove on articles for delete using(staff_role()='admin');
create policy join_list on subscribers for insert with check(true);
create policy admin_read on subscribers for select using(staff_role()='admin');
insert into storage.buckets(id,name,public) values('media','media',true);
create policy staff_upload on storage.objects for insert to authenticated with check(bucket_id='media' and public.staff_role() is not null);

insert into categories(name,slug,position) select n, s, p from (values
('World History','world-history',1),('African History','african-history',2),('Ancient Civilisations','ancient-civilisations',3),('People and Personalities','people',4),
('Science and Inventions','science',5),('History of Medicine','medicine',6),('Culture and Heritage','culture',7),('Untold Stories','untold',8)) v(n,s,p);

insert into articles(title,slug,excerpt,body,sources,author_name,category_id,status,featured)
select 'Great Zimbabwe: a city in stone','great-zimbabwe','Demonstration article. A great African city built without mortar.',
E'Great Zimbabwe flourished between about the eleventh and fifteenth centuries. Its builders, ancestors of the Shona, raised dry-stone walls without mortar.\n\n## Trade and power\n\nFinds at the site, including glass beads and Chinese ceramics, show links to Indian Ocean trade.\n\n## A contested past\n\nColonial-era writers wrongly credited outsiders. Archaeological research established its African origin.',
'https://whc.unesco.org/en/list/364/','HOA demonstration',id,'published',true from categories where slug='african-history';
insert into articles(title,slug,excerpt,body,sources,author_name,category_id,status)
select 'How smallpox was defeated','smallpox-eradication','Demonstration article. From early vaccination to global eradication.',
E'In 1796 Edward Jenner tested the use of cowpox material to protect against smallpox. Earlier forms of inoculation had long been practised in Asia and Africa.\n\n## Eradication\n\nAfter an intensified global campaign, the World Health Assembly declared smallpox eradicated in 1980.',
'https://www.who.int/health-topics/smallpox','HOA demonstration',id,'published' from categories where slug='medicine';
