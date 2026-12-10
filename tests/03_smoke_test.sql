-- OPTIONAL: run only in a TEST project after creating two confirmed test users.
-- Replace both UUID placeholders. Everything in this script is rolled back.
-- Do not run concurrently with real users. Uses postgres privileges to simulate Auth.
begin;
do $$
declare a uuid='00000000-0000-0000-0000-000000000001';
 b uuid='00000000-0000-0000-0000-000000000002';
 r jsonb; s jsonb; mid uuid; q integer; opt text; n integer; x integer; old_a integer; old_b integer;
begin
 if a=b or (select count(*) from auth.users where id in (a,b))<>2 then raise exception 'Replace a,b with two real test user UUIDs'; end if;
 if exists(select 1 from quiz_private.matches where status='active') or exists(select 1 from quiz_private.queue) then raise exception 'Test requires an empty queue and no active matches'; end if;
 if has_function_privilege('anon','public.quiz_action(text,jsonb)','execute') or has_table_privilege('authenticated','quiz_private.questions','select') then raise exception 'Security grants invalid'; end if;
 select count(*) into n from quiz_private.questions;
 if n<>302 then raise exception 'Expected 302 eligible questions, got %',n; end if;
 perform set_config('request.jwt.claim.sub',a::text,true);perform set_config('request.jwt.claims',jsonb_build_object('sub',a,'role','authenticated')::text,true);
 perform public.quiz_action('profile',jsonb_build_object('name','Smoke A'));
 r=public.quiz_action('join'); if r->>'phase'<>'queue' then raise exception 'A not queued: %',r; end if;
 perform set_config('request.jwt.claim.sub',b::text,true);perform set_config('request.jwt.claims',jsonb_build_object('sub',b,'role','authenticated')::text,true);
 perform public.quiz_action('profile',jsonb_build_object('name','Smoke B'));
 s=public.quiz_action('join'); if s->>'phase'<>'active' then raise exception 'B not matched';end if;
 mid=(s->>'match')::uuid;
 if s?'answer_key' or s?'opponent_answers' or s?'score' then raise exception 'Answers leaked';end if;
 if exists(select 1 from generate_series(1,5) g(c) where (select count(*) from quiz_private.questions k join quiz_private.matches m on k.id=any(m.ids) where m.id=mid and k.chapter=g.c)<>6) then raise exception 'Invalid chapter balance';end if;
 -- Skip 3-second countdown in test only.
 update quiz_private.matches set starts_at=clock_timestamp()-interval '1 second',deadline=clock_timestamp()+interval '1199 seconds' where id=mid;
 select elo into old_a from quiz_private.profiles where id=a; select elo into old_b from quiz_private.profiles where id=b;
 perform set_config('request.jwt.claim.sub',a::text,true);perform set_config('request.jwt.claims',jsonb_build_object('sub',a,'role','authenticated')::text,true);
 r=public.quiz_action('state');if r->'ids' is distinct from s->'ids' then raise exception 'Different question sets';end if;
 q=(r->'ids'->>0)::integer;select correct[1] into opt from quiz_private.questions where id=q;
 r=public.quiz_action('answer',jsonb_build_object('match',mid,'id',q,'choice',opt));
 r=public.quiz_action('submit',jsonb_build_object('match',mid));
 if r->>'phase'<>'active' or r?'answer_key' or r?'score' or r->'mine'->>'submitted'<>'true' then raise exception 'Early submit leaked result or did not lock';end if;
 r=public.quiz_action('answer',jsonb_build_object('match',mid,'id',(r->'ids'->>1)::integer,'choice','A'));
 if (select count(*) from jsonb_object_keys(r->'mine'->'answers'))<>1 then raise exception 'Answer changed after submit';end if;
 perform pg_sleep(0.05);
 perform set_config('request.jwt.claim.sub',b::text,true);perform set_config('request.jwt.claims',jsonb_build_object('sub',b,'role','authenticated')::text,true);
 s=public.quiz_action('answer',jsonb_build_object('match',mid,'id',q,'choice',opt));
 s=public.quiz_action('submit',jsonb_build_object('match',mid));
 if s->>'phase'<>'finished' or s->>'outcome'<>'loss' or (s->>'score')::int<>1 or (s->>'opponent_score')::int<>1 or not(s?'answer_key') then raise exception 'Tie-break / reveal failed: %',s;end if;
 select elo into x from quiz_private.profiles where id=b;
 perform public.quiz_action('submit',jsonb_build_object('match',mid));
 if x<>(select elo from quiz_private.profiles where id=b) then raise exception 'Double Elo';end if;
 if (select sum(elo) from quiz_private.profiles where id in(a,b))<>old_a+old_b then raise exception 'Elo is not zero-sum';end if;
 raise notice 'PASS: queue, 6 per chapter, same exam, no early key, answer lock, elapsed tie-break, single Elo update';
 -- Next match: timeout finalizes even without explicit submit.
 perform public.quiz_action('join');
 perform set_config('request.jwt.claim.sub',a::text,true);perform set_config('request.jwt.claims',jsonb_build_object('sub',a,'role','authenticated')::text,true);
 r=public.quiz_action('join');mid=(r->>'match')::uuid;
 update quiz_private.matches set starts_at=clock_timestamp()-interval '1201 seconds',deadline=clock_timestamp()-interval '1 second' where id=mid;
 r=public.quiz_action('state');if r->>'phase'<>'finished' or r->>'reason'<>'timeout' or r->>'outcome'<>'draw' then raise exception 'Timeout not settled';end if;
 raise notice 'PASS: timeout and draw. ROLLBACK below removes all test changes.';
end $$;
rollback;
