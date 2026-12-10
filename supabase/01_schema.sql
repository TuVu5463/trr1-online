-- Run as postgres in Supabase SQL Editor. Safe to rerun on same schema.
begin;
create schema if not exists quiz_private;
revoke all on schema quiz_private from public, anon, authenticated;
create table if not exists quiz_private.questions (
 id integer primary key, chapter integer not null check(chapter between 1 and 5),
 options text[] not null, correct text[] not null check(cardinality(correct)>0 and correct <@ options)
);
create table if not exists quiz_private.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 name text not null check(char_length(name) between 2 and 24),
 elo integer not null default 1000, wins integer not null default 0, losses integer not null default 0,
 draws integer not null default 0, streak integer not null default 0,
 active_match uuid, last_match uuid
);
create table if not exists quiz_private.queue (
 uid uuid primary key references quiz_private.profiles(id) on delete cascade,
 joined_at timestamptz not null, seen_at timestamptz not null
);
create table if not exists quiz_private.matches (
 id uuid primary key default gen_random_uuid(), ids integer[] not null check(cardinality(ids) in (10,30)),
 starts_at timestamptz not null, deadline timestamptz not null,
 status text not null default 'active' check(status in ('active','finished','cancelled')),
 winner uuid, reason text, ended_at timestamptz
);
create table if not exists quiz_private.members (
 match_id uuid references quiz_private.matches(id) on delete cascade,
 uid uuid references quiz_private.profiles(id) on delete cascade,
 name text not null, elo_before integer not null, elo_after integer,
 answers jsonb not null default '{}', submitted_at timestamptz, last_seen timestamptz not null,
 score integer, elapsed_ms integer, primary key(match_id,uid)
);
create index if not exists quiz_member_uid_idx on quiz_private.members(uid);
create index if not exists quiz_active_idx on quiz_private.matches(deadline) where status='active';
alter table quiz_private.questions enable row level security;
alter table quiz_private.profiles enable row level security;
alter table quiz_private.queue enable row level security;
alter table quiz_private.matches enable row level security;
alter table quiz_private.members enable row level security;
revoke all on all tables in schema quiz_private from public,anon,authenticated;

-- Internal helper: score and settle exactly once under the RPC transaction lock.
create or replace function quiz_private.settle(mid uuid, t timestamptz, why text, forfeiter uuid default null)
returns void language plpgsql security definer set search_path='' as $$
declare m quiz_private.matches%rowtype; a quiz_private.members%rowtype; b quiz_private.members%rowtype;
 w uuid; sa numeric; d integer;
begin
 select * into m from quiz_private.matches where id=mid for update;
 if not found or m.status<>'active' then return; end if;
 if why='abandoned' then
  update quiz_private.matches set status='cancelled',reason=why,ended_at=t where id=mid;
  update quiz_private.members set elo_after=elo_before where match_id=mid;
 else
  update quiz_private.members x set submitted_at=coalesce(x.submitted_at,least(t,m.deadline)),
   score=(select count(*) from quiz_private.questions q where q.id=any(m.ids) and (x.answers->>q.id::text)=any(q.correct)),
   elapsed_ms=greatest(0,least(1200000,floor(extract(epoch from (coalesce(x.submitted_at,least(t,m.deadline))-m.starts_at))*1000)::integer))
   where x.match_id=mid;
  select * into a from quiz_private.members where match_id=mid order by uid limit 1;
  select * into b from quiz_private.members where match_id=mid and uid<>a.uid;
  if forfeiter is not null then w=case when forfeiter=a.uid then b.uid else a.uid end;
  elsif a.score>b.score or (a.score=b.score and a.elapsed_ms<b.elapsed_ms) then w=a.uid;
  elsif b.score>a.score or (a.score=b.score and b.elapsed_ms<a.elapsed_ms) then w=b.uid;
  else w=null; end if;
  sa=case when w is null then 0.5 when w=a.uid then 1 else 0 end;
  d=round(32*(sa-1/(1+power(10::numeric,(b.elo_before-a.elo_before)::numeric/400))))::integer;
  update quiz_private.members set elo_after=elo_before+case when uid=a.uid then d else -d end where match_id=mid;
  update quiz_private.profiles p set elo=x.elo_after,
   wins=p.wins+case when w=p.id then 1 else 0 end,
   losses=p.losses+case when w is not null and w<>p.id then 1 else 0 end,
   draws=p.draws+case when w is null then 1 else 0 end,
   streak=case when w=p.id then p.streak+1 else 0 end
  from quiz_private.members x where x.match_id=mid and x.uid=p.id;
  update quiz_private.matches set status='finished',winner=w,reason=why,ended_at=t where id=mid;
 end if;
 update quiz_private.profiles set active_match=null,last_match=mid where active_match=mid;
end $$;

-- Only this authenticated RPC is exposed. All state changes are serialized for a small class deployment.
create or replace function public.quiz_action(p_action text,p_data jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid=auth.uid(); t timestamptz; p quiz_private.profiles%rowtype; m quiz_private.matches%rowtype;
 me quiz_private.members%rowtype; opp quiz_private.members%rowtype; other_uid uuid; mid uuid;
 ids integer[]; qid integer; choice text; nm text; z record; stale integer; absent uuid; answer_key jsonb; hist jsonb; ranks jsonb; chapter_stats jsonb;
 result jsonb; qrow quiz_private.questions%rowtype;
begin
 if u is null then raise exception 'Bạn cần đăng nhập'; end if;
 if p_action is null or p_action not in ('profile','state','join','cancel','answer','submit','forfeit','dismiss','dashboard') then raise exception 'Hành động không hợp lệ'; end if;
 perform pg_catalog.pg_advisory_xact_lock(73431201);
 t=clock_timestamp();
 select * into p from quiz_private.profiles where id=u;
 if p_action='profile' then
  nm=trim(coalesce(p_data->>'name',''));
  if char_length(nm)<2 or char_length(nm)>24 then raise exception 'Tên phải có 2–24 ký tự'; end if;
  if p.active_match is not null then raise exception 'Không đổi tên trong trận'; end if;
  insert into quiz_private.profiles(id,name) values(u,nm) on conflict(id) do update set name=excluded.name;
  select * into p from quiz_private.profiles where id=u;
 elsif p.id is null then return jsonb_build_object('phase','setup'); end if;
 -- Expiry is determined server-side. Sweep on any request, including a returning player.
 delete from quiz_private.queue where seen_at<t-interval '30 seconds';
 for z in select id,deadline,starts_at from quiz_private.matches where status='active' loop
  if t>=z.deadline then perform quiz_private.settle(z.id,t,'timeout');
  else
   select count(*), (array_agg(uid))[1] into stale,absent from quiz_private.members where match_id=z.id and submitted_at is null and last_seen<t-interval '30 seconds';
   if stale=2 then perform quiz_private.settle(z.id,t,'abandoned');
   elsif stale=1 and exists(select 1 from quiz_private.members where match_id=z.id and uid<>absent and last_seen>=t-interval '30 seconds') then
    perform quiz_private.settle(z.id,t,'disconnect',absent);
   end if;
  end if;
 end loop;
 select * into p from quiz_private.profiles where id=u;
 if p.active_match is not null then
  select * into m from quiz_private.matches where id=p.active_match;
  update quiz_private.members set last_seen=t where match_id=m.id and uid=u;
  select * into me from quiz_private.members where match_id=m.id and uid=u;
  if p_action in ('answer','submit','forfeit') then
   if p_data->>'match' is distinct from m.id::text then raise exception 'Trận đấu không còn hợp lệ'; end if;
   if p_action='forfeit' then perform quiz_private.settle(m.id,t,'forfeit',u);
   elsif me.submitted_at is null and t>=m.starts_at and t<m.deadline then
    if p_action='answer' then
     qid=(p_data->>'id')::integer; choice=p_data->>'choice';
     select * into qrow from quiz_private.questions where id=qid and id=any(m.ids);
     if not found or choice is null or not(choice=any(qrow.options)) then raise exception 'Đáp án không hợp lệ'; end if;
     update quiz_private.members set answers=jsonb_set(answers,array[qid::text],to_jsonb(choice),true) where match_id=m.id and uid=u;
    else
     update quiz_private.members set submitted_at=t where match_id=m.id and uid=u;
     if not exists(select 1 from quiz_private.members where match_id=m.id and submitted_at is null) then perform quiz_private.settle(m.id,t,'submitted'); end if;
    end if;
   end if;
  end if;
 elsif p_action='join' then
  if (select count(*) from quiz_private.questions)<30 or exists(select 1 from generate_series(1,5) as g(ch) where (select count(*) from quiz_private.questions q where q.chapter=g.ch)<6) then raise exception 'Ngân hàng chưa đủ 30 câu: cần ít nhất 6 câu mỗi chương'; end if;
  insert into quiz_private.queue(uid,joined_at,seen_at) values(u,t,t) on conflict(uid) do update set seen_at=t;
  select q.uid into other_uid from quiz_private.queue q join quiz_private.profiles pr on pr.id=q.uid where q.uid<>u and pr.active_match is null order by q.joined_at limit 1;
  if other_uid is not null then
   select array_agg(s.id order by random()) into ids from generate_series(1,5) as g(ch) cross join lateral (select id from quiz_private.questions where chapter=g.ch order by random() limit 6) s;
   insert into quiz_private.matches(ids,starts_at,deadline) values(ids,t+interval '3 seconds',t+interval '1203 seconds') returning id into mid;
   insert into quiz_private.members(match_id,uid,name,elo_before,last_seen) select mid,id,name,elo,t from quiz_private.profiles where id in (u,other_uid);
   update quiz_private.profiles set active_match=mid,last_match=mid where id in (u,other_uid);
   delete from quiz_private.queue where uid in (u,other_uid);
  else update quiz_private.profiles set last_match=null where id=u; end if;
 elsif p_action='cancel' then delete from quiz_private.queue where uid=u;
 elsif p_action='dismiss' then update quiz_private.profiles set last_match=null where id=u;
 elsif p_action='state' then update quiz_private.queue set seen_at=t where uid=u;
 end if;
 select * into p from quiz_private.profiles where id=u;
 result=jsonb_build_object('server_now',t,'profile',jsonb_build_object('name',p.name,'elo',p.elo,'wins',p.wins,'losses',p.losses,'draws',p.draws,'streak',p.streak));
 if p_action='dashboard' then
  select coalesce(jsonb_agg(to_jsonb(r)),'[]') into ranks from (select name,elo,wins,losses,draws,streak from quiz_private.profiles order by elo desc,wins desc,id limit 100) r;
  select coalesce(jsonb_agg(to_jsonb(r)),'[]') into hist from (select mm.id,mm.ended_at,mm.status,mm.reason,case when mm.status='cancelled' then 'cancelled' when mm.winner=u then 'win' when mm.winner is null then 'draw' else 'loss' end outcome,x.score,x.elapsed_ms,x.elo_after-x.elo_before delta,y.name opponent,y.score opponent_score from quiz_private.members x join quiz_private.matches mm on mm.id=x.match_id join quiz_private.members y on y.match_id=mm.id and y.uid<>u where x.uid=u and mm.status<>'active' order by mm.ended_at desc limit 30) r;
  select coalesce(jsonb_agg(to_jsonb(r) order by r.chapter),'[]') into chapter_stats from (
   select g.ch chapter, count(q.id) total, count(q.id) filter(where (x.answers->>q.id::text)=any(q.correct)) correct
   from generate_series(1,5) g(ch)
   left join quiz_private.members x on x.uid=u and exists(select 1 from quiz_private.matches mm where mm.id=x.match_id and mm.status='finished' and mm.reason in ('submitted','timeout'))
   left join quiz_private.matches mm on mm.id=x.match_id
   left join quiz_private.questions q on q.chapter=g.ch and q.id=any(mm.ids)
   group by g.ch) r;
  result=result||jsonb_build_object('ranks',ranks,'history',hist,'chapter_stats',chapter_stats);
 end if;
 mid=coalesce(p.active_match,p.last_match);
 if mid is not null then
  select * into m from quiz_private.matches where id=mid;
  select * into me from quiz_private.members where match_id=mid and uid=u;
  select * into opp from quiz_private.members where match_id=mid and uid<>u;
  result=result||jsonb_build_object('phase',m.status,'match',m.id,'ids',m.ids,'starts_at',m.starts_at,'deadline',m.deadline,'mine',jsonb_build_object('name',me.name,'elo',me.elo_before,'answers',me.answers,'submitted',me.submitted_at is not null),'opponent',jsonb_build_object('name',opp.name,'elo',opp.elo_before,'count',(select count(*) from jsonb_object_keys(opp.answers)),'submitted',opp.submitted_at is not null,'online',opp.last_seen>=t-interval '10 seconds','answered_ids',case when me.submitted_at is not null then (select coalesce(jsonb_agg(k::integer),'[]') from jsonb_object_keys(opp.answers) as a(k)) else '[]'::jsonb end));
  if m.status='finished' then
   select jsonb_object_agg(id,correct) into answer_key from quiz_private.questions where id=any(m.ids);
   result=result||jsonb_build_object('outcome',case when m.winner=u then 'win' when m.winner is null then 'draw' else 'loss' end,'reason',m.reason,'answer_key',answer_key,'score',me.score,'elapsed_ms',me.elapsed_ms,'delta',me.elo_after-me.elo_before,'opponent_score',opp.score,'opponent_elapsed_ms',opp.elapsed_ms,'opponent_answers',opp.answers,'opponent_delta',opp.elo_after-opp.elo_before);
  elsif m.status='cancelled' then result=result||jsonb_build_object('reason',m.reason); end if;
 elsif exists(select 1 from quiz_private.queue where uid=u) then result=result||jsonb_build_object('phase','queue');
 else result=result||jsonb_build_object('phase','idle'); end if;
 return result;
end $$;
revoke all on function quiz_private.settle(uuid,timestamptz,text,uuid) from public,anon,authenticated;
revoke all on function public.quiz_action(text,jsonb) from public,anon,authenticated;
grant execute on function public.quiz_action(text,jsonb) to authenticated;
commit;
notify pgrst, 'reload schema';
