create table entries(id uuid primary key default gen_random_uuid(), kind text not null check(kind in('event','fact','quote','resource')),
 title text not null, body text not null default '', source text not null check(source ~ '^https?://'),
 year int, month int check(month between 1 and 12), day int check(day between 1 and 31), african boolean not null default false,
 check(kind<>'event' or year is not null));
alter table entries enable row level security;
grant select on entries to anon,authenticated;
grant insert,update,delete on entries to authenticated;
create policy read on entries for select using(true);
create policy staff on entries for all using(staff_role() is not null) with check(staff_role() is not null);
insert into entries(kind,title,body,source,year,month,day,african) values
('event','Mansa Musa’s pilgrimage','The ruler of Mali travelled to Mecca, drawing wide attention to his empire’s wealth.','https://www.britannica.com/biography/Musa-I-of-Mali',1324,null,null,true),
('event','Battle of Adwa','Ethiopian forces defeated an invading Italian army.','https://www.britannica.com/event/Battle-of-Adwa',1896,3,1,true),
('event','Discovery of penicillin','Alexander Fleming observed a mould that stopped bacteria growing.','https://www.nobelprize.org/prizes/medicine/1945/summary/',1928,9,null,false),
('event','Ghana’s independence','Ghana became independent from British rule.','https://www.britannica.com/place/Ghana',1957,3,6,true),
('event','Nigeria’s independence','Nigeria became independent from British rule.','https://www.britannica.com/place/Nigeria',1960,10,1,true),
('event','Organisation of African Unity founded','African states formed the forerunner of the African Union.','https://au.int/en/overview',1963,5,25,true),
('event','First crewed Moon landing','Apollo 11 landed astronauts on the Moon.','https://www.nasa.gov/mission/apollo-11/',1969,7,20,false),
('fact','Sudan has ancient pyramids','Rulers of the Kingdom of Kush were buried beneath pyramids at Meroë.','https://whc.unesco.org/en/list/1336/',null,null,null,true),
('fact','Timbuktu was a city of scholars','It was a major centre of Islamic learning in the 15th and 16th centuries.','https://whc.unesco.org/en/list/119/',null,null,null,true),
('quote','George Santayana, The Life of Reason (1905)','Those who cannot remember the past are condemned to repeat it.','https://www.gutenberg.org/ebooks/15000',null,null,null,false),
('resource','General History of Africa','UNESCO’s multi-volume history of the continent.','https://www.unesco.org/en/general-history-africa',null,null,null,true),
('resource','World Heritage List','Descriptions of listed sites around the world.','https://whc.unesco.org/en/list/',null,null,null,false),
('resource','British Museum collection','Searchable records of museum objects.','https://www.britishmuseum.org/collection',null,null,null,false),
('resource','South African History Online','Articles and archive material on South African and African history.','https://www.sahistory.org.za/',null,null,null,true);
