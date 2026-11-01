-- Empty disposable local PostgreSQL only. Never run this fixture in production.
\ir officer-task-manual-completion.fixture.sql
\ir ../supabase/officer-task-participant-removal.sql
\ir ../supabase/officer-task-participant-addition.sql
\ir ../supabase/officer-task-participant-addition.sql
begin;
do $$
declare
 officer uuid:='11111111-1111-4111-8111-111111111111';
 teammate uuid:='22222222-2222-4222-8222-222222222222';
 advisor uuid:='33333333-3333-4333-8333-333333333333';
 president uuid:='44444444-4444-4444-8444-444444444444';
 solo uuid; submitted uuid; closed uuid; cancelled uuid;
begin
 execute 'set local role authenticated';
 perform set_config('request.jwt.claim.sub',officer::text,true);
 solo:=public.save_officer_task('Manage solo participants','Original instructions');
 submitted:=public.save_officer_task('Manage submitted participants','Original instructions');
 closed:=public.save_officer_task('Completed participants');
 cancelled:=public.save_officer_task('Cancelled participants');
 perform public.submit_officer_task(submitted,null,'Keep the original shared deliverable.');
 perform public.test_denied(format('select public.add_officer_task_participant(%L,%L)',solo,teammate));
 perform set_config('request.jwt.claim.sub',president::text,true);
 perform public.add_officer_task_participant(solo,president);
 perform public.test_assert((select individual_peet and assigned_to=officer and created_by=officer from public.tasks where id=solo),'President can join another creator solo task without changing ownership');
 perform public.test_denied(format('select public.add_officer_task_participant(%L,%L)',solo,president));
 perform public.test_denied(format('select public.add_officer_task_participant(%L,%L)',solo,advisor));
 perform public.test_denied(format('select public.add_officer_task_participant(%L,null)',solo));
 -- A participating president can add others and remove the primary officer.
 perform public.add_officer_task_participant(solo,teammate);
 perform public.remove_officer_task_participant(solo,officer);
 perform public.test_assert((select assigned_to<>officer and created_by=officer and description='Original instructions' from public.tasks where id=solo),'Primary transfer preserves creator and task instructions');
 perform public.add_officer_task_participant(solo,officer);
 perform public.test_assert((select count(*)=2 from public.officer_task_members where task_id=solo),'Removed officer can be re-added without duplicate membership');
 perform set_config('request.jwt.claim.sub',advisor::text,true);
 perform public.add_officer_task_participant(submitted,teammate);
 perform public.test_assert((select individual_peet and status='submitted' and submitted_at is not null and submission_description='Keep the original shared deliverable.' from public.tasks where id=submitted),'Advisor adds after submission without replacing evidence');
 perform public.test_assert(not exists(select 1 from public.gea_peet_tasks where task_id=submitted and student_id=teammate),'Adding does not fabricate a reflection');
 perform public.remove_officer_task_participant(submitted,teammate);
 perform public.test_denied(format('select public.remove_officer_task_participant(%L,%L)',submitted,officer));
 perform public.end_officer_task(closed,'Closed tasks keep historical participants.');
 perform public.cancel_officer_task(cancelled,'Cancelled tasks keep historical participants.');
 perform public.test_denied(format('select public.add_officer_task_participant(%L,%L)',closed,teammate));
 perform public.test_denied(format('select public.add_officer_task_participant(%L,%L)',cancelled,teammate));
 execute 'reset role';
 perform public.test_assert(exists(select 1 from public.officer_tracking_audit where table_name='officer_task_members' and action='INSERT' and actor_id=advisor and after_record->>'task_id'=submitted::text),'Advisor additions are audited');
 update public.officer_profiles set access_enabled=false where id=teammate;
 execute 'set local role authenticated';
 perform public.test_denied(format('select public.add_officer_task_participant(%L,%L)',submitted,teammate));
 execute 'reset role';
 update public.officer_profiles set access_enabled=false where id=advisor;
 execute 'set local role authenticated';
 perform public.test_denied(format('select public.add_officer_task_participant(%L,%L)',submitted,president));
 execute 'reset role';
 execute 'set local role anon';
 perform public.test_denied(format('select public.add_officer_task_participant(%L,%L)',submitted,president));
 execute 'reset role';
end $$;
rollback;
select 'Participant addition and removal checks passed.';
