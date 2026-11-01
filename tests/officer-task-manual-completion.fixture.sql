-- Empty disposable local database only. Never run this fixture in production.
\ir peet-ai.fixture.sql
reset role;
alter table auth.users add column email text;
create table public.teacher_profiles(auth_user_id uuid);
alter table public.officer_task_members add constraint manual_fixture_members_key unique(task_id,officer_id);
alter table public.officer_task_members add column id uuid default gen_random_uuid(), add column added_at timestamptz default now();
\ir ../supabase/officer-accountability.sql
\ir ../supabase/officer-task-followthrough.sql
\ir ../supabase/officer-task-reviewer-management.sql
\ir ../supabase/officer-shared-tasks.sql
\ir ../supabase/officer-individual-contributions.sql
\ir ../supabase/officer-task-manual-completion.sql
\ir ../supabase/officer-task-manual-completion.sql
begin;
do $$
declare
 officer uuid:='11111111-1111-4111-8111-111111111111';
 teammate uuid:='22222222-2222-4222-8222-222222222222';
 advisor uuid:='33333333-3333-4333-8333-333333333333';
 president uuid:='44444444-4444-4444-8444-444444444444';
 solo uuid; shared uuid; unscored uuid; submitted uuid; cancelled uuid; own_task uuid; own_shared uuid;
 scores jsonb; original_completed timestamptz;
begin
 execute 'set local role authenticated';
 perform set_config('request.jwt.claim.sub',officer::text,true);
 solo:=public.save_officer_task('Unsubmitted solo');
 shared:=public.save_officer_shared_task('Unsubmitted collaboration','',null,array[officer,teammate]);
 unscored:=public.save_officer_task('Unscored completion');
 submitted:=public.save_officer_task('Submitted work');
 cancelled:=public.save_officer_task('Cancelled work');
 perform public.submit_officer_task(submitted,null,'Actual officer submission.');
 perform public.request_officer_task_cancellation(shared,'Please reconsider this assignment.');
 scores:=jsonb_build_array(jsonb_build_object('officer_id',officer,'efficiency',3,'effectiveness',3.5,'time',2.5));
 perform public.test_denied(format('select public.complete_officer_task(%L,''Unauthorized completion'',%L::jsonb)',solo,scores));
 perform set_config('request.jwt.claim.sub',president::text,true);
 perform public.test_denied(format('select public.complete_officer_task(%L,''Missing participant scores'',%L::jsonb)',shared,scores));
 perform public.test_assert((select status='in_progress' and ended_by is null from public.tasks where id=shared),'Missing scores roll back completion');
 perform public.test_assert((select status='pending' from public.officer_task_cancellation_requests where task_id=shared),'Failed completion preserves pending request');
 perform public.test_denied(format('select public.complete_officer_task(%L,''Invalid PEET score'',%L::jsonb)',solo,jsonb_set(scores,'{0,time}','0')));
 perform public.test_assert((select status='in_progress' from public.tasks where id=solo),'Invalid scores leave task active');
 perform public.complete_officer_task(solo,'President verified completed work.',scores);
 perform public.test_assert((select status='completed' and submitted_at is null and ended_by=president from public.tasks where id=solo),'President scores without submission');
 perform public.test_assert((select effectiveness=3.5 from public.peet_evaluations where task_id=solo),'Solo scores saved');
 scores:=scores||jsonb_build_array(jsonb_build_object('officer_id',teammate,'efficiency',4,'effectiveness',2,'time',3));
 perform public.test_denied(format('select public.complete_officer_task(%L,''Duplicate participant scores'',%L::jsonb)',shared,jsonb_build_array(scores->0,scores->0)));
 perform public.test_denied(format('select public.complete_officer_task(%L,''Missing pillar must fail'',%L::jsonb)',shared,jsonb_set(scores,'{1,time}','null')));
 perform public.test_assert(not exists(select 1 from public.peet_evaluations where task_id=shared),'Failed second score rolls back first score');
 perform public.complete_officer_task(shared,'President observed each contribution.',scores);
 perform public.test_assert((select count(*)=2 from public.peet_evaluations where task_id=shared and officer_id is not null),'Shared scores are individual');
 perform public.test_assert(not exists(select 1 from public.gea_peet_tasks where task_id=shared),'No fabricated reflections');
 perform public.test_assert((select status='rejected' from public.officer_task_cancellation_requests where task_id=shared),'Completion resolves pending cancellation');
 select completed_at into original_completed from public.tasks where id=shared;
 perform set_config('request.jwt.claim.sub',advisor::text,true);
 perform public.complete_officer_task(shared,'Advisor adjusted the individual scores.',jsonb_set(scores,'{0,efficiency}','2'));
 perform public.test_assert((select count(*)=2 from public.peet_evaluations where task_id=shared),'Adjusting scores does not duplicate them');
 perform public.test_assert((select efficiency=2 and evaluated_by=advisor from public.peet_evaluations where task_id=shared and officer_id=officer),'Advisor can adjust President completion');
 perform public.test_assert((select completed_at=original_completed and ended_by=president from public.tasks where id=shared),'Adjustments preserve completion history');
 perform public.complete_officer_task(submitted,'Advisor verified submitted work.',jsonb_build_array(scores->0));
 perform public.test_assert((select submission_description='Actual officer submission.' and submitted_at is not null from public.tasks where id=submitted),'Submitted evidence preserved');
 perform public.complete_officer_task(unscored,'Advisor closed without a score.');
 perform public.test_assert(not exists(select 1 from public.peet_evaluations where task_id=unscored),'Unscored completion remains available');
 perform public.complete_officer_task(unscored,'Advisor added scores after completion.',jsonb_build_array(scores->0));
 perform public.test_assert(exists(select 1 from public.peet_evaluations where task_id=unscored),'Can score previously unscored completion');
 perform public.cancel_officer_task(cancelled,'This task was cancelled.');
 perform public.test_denied(format('select public.complete_officer_task(%L,''Cannot complete cancelled work'')',cancelled));
 perform set_config('request.jwt.claim.sub',president::text,true);
 own_shared:=public.save_officer_shared_task('President participates','',null,array[president,officer]);
 execute 'reset role';
 insert into public.gea_peet_tasks(task_id,student_id,student_name,title,description,category,source_context,assessment,assessed_model)
 values(own_shared,officer,'Officer','President participates','Actual saved reflection draft','Logistics','{}','{"studentQuestions":["What did you do?"]}','fixture');
 execute 'set local role authenticated';
 perform public.complete_officer_task(own_shared,'President scored their shared task.',jsonb_build_array(
  jsonb_build_object('officer_id',president,'efficiency',3,'effectiveness',3,'time',3),scores->0));
 perform public.test_assert((select count(*)=2 from public.peet_evaluations where task_id=own_shared),'President can read every score on own collaboration');
 execute 'reset role';
 perform public.test_assert((select status='approved' and description='Actual saved reflection draft' and version=2 from public.gea_peet_tasks where task_id=own_shared),'Existing reflection updated without replacing evidence');
 execute 'set local role authenticated';
 own_task:=public.save_officer_task('President own task');
 perform public.complete_officer_task(own_task,'President can score their own task.',jsonb_build_array(jsonb_build_object('officer_id',president,'efficiency',3,'effectiveness',3,'time',3)));
 perform public.test_assert((select ended_by=president and status='completed' from public.tasks where id=own_task),'President completes own task');
 perform set_config('request.jwt.claim.sub',advisor::text,true);
 perform public.complete_officer_task(own_task,'Advisor scored President work without submission.',jsonb_build_array(jsonb_build_object('officer_id',president,'efficiency',3,'effectiveness',3,'time',3)));
 execute 'reset role';
 update public.officer_profiles set access_enabled=false where id=president;
 execute 'set local role authenticated';
 perform set_config('request.jwt.claim.sub',president::text,true);
 perform public.test_denied(format('select public.complete_officer_task(%L,''Disabled reviewer cannot score'',%L::jsonb)',solo,jsonb_build_array(scores->0)));
 execute 'reset role';
end $$;
rollback;
select 'Manual task completion checks passed.';
