-- Run after officer-individual-contributions.sql and officer-task-scored-ending.sql.
-- Presidents and advisors may manually complete and score tasks, including their own.
begin;
create or replace function public.guard_officer_task_end()
returns trigger language plpgsql security definer set search_path='' as $$ begin
 if tg_op='INSERT' then
  if new.ended_by is not null or new.end_notes is not null then raise exception 'New tasks cannot already be ended.'; end if;
 elsif new.ended_by is distinct from old.ended_by or new.end_notes is distinct from old.end_notes then
  if old.ended_by is not null or old.status='completed' or old.cancelled_at is not null then
   raise exception 'This task is already closed.';
  end if;
  if not public.has_officer_access() or not public.is_peet_admin() or auth.uid() is null
   or new.assigned_to is distinct from old.assigned_to or new.ended_by is distinct from auth.uid() or new.status<>'completed' then
   raise exception 'Reviewer access is required to end this task.';
  end if;
 end if;
 return new;
end $$;

create or replace function public.end_officer_task(p_task_id uuid,p_notes text)
returns void language plpgsql security definer set search_path='' as $$
declare v_task public.tasks; begin
 if not public.has_officer_access() or not public.is_peet_admin() then raise exception 'Reviewer access is required.'; end if;
 select * into v_task from public.tasks where id=p_task_id for update;
 if not found or v_task.cancelled_at is not null or v_task.status='completed' then raise exception 'This task is already closed or unavailable.'; end if;
 if p_notes is null or length(btrim(p_notes)) not between 10 and 2000 then raise exception 'Explain why this task is being ended in 10–2,000 characters.'; end if;
 update public.tasks set status='completed',completed_at=now(),ended_by=auth.uid(),end_notes=btrim(p_notes) where id=p_task_id;
 update public.officer_task_cancellation_requests set status='rejected',review_notes=btrim(p_notes),
  reviewed_by=auth.uid(),reviewed_at=now() where task_id=p_task_id and status='pending';
end $$;

create or replace function public.check_peet_reviewer()
returns trigger language plpgsql security definer set search_path='' as $$ begin
 -- Manual completion is available to any active reviewer, even
 -- when a participant is a President. Ordinary reflection reviews keep their rules.
 if new.evaluated_by=auth.uid() and public.has_officer_access() and public.is_peet_admin()
  and exists(select 1 from public.tasks where id=new.task_id and status='completed' and cancelled_at is null) then
  return new;
 end if;
 if exists(select 1 from public.officer_task_members where task_id=new.task_id) and
  exists(select 1 from public.tasks t where t.id=new.task_id and
   (t.assigned_to=new.evaluated_by or exists(select 1 from public.officer_task_members m where m.task_id=t.id and m.officer_id=new.evaluated_by))) then
  raise exception 'A reviewer who is not on this shared task must evaluate it.';
 end if;
 if exists(select 1 from public.super_admins where auth_user_id=new.evaluated_by) then return new; end if;
 if exists(select 1 from public.officer_profiles p where p.reviewer_kind='president' and
  (exists(select 1 from public.tasks t where t.id=new.task_id and t.assigned_to=p.id) or
   exists(select 1 from public.officer_task_members m where m.task_id=new.task_id and m.officer_id=p.id))) and
  not exists(select 1 from public.officer_profiles where id=new.evaluated_by and role='admin' and reviewer_kind='advisor') then
  raise exception 'The President’s PEET performance must be evaluated by the Academy Advisor.';
 end if;
 return new;
end $$;

create or replace function public.complete_officer_task(p_task_id uuid,p_notes text,p_scores jsonb default null)
returns void language plpgsql security definer set search_path='' as $$
declare v_task public.tasks; v_people uuid[]; v_row jsonb; v_officer uuid;
 v_eff numeric; v_effect numeric; v_time numeric;
begin
 if auth.uid() is null or not public.has_officer_access() or not public.is_peet_admin() then
  raise exception 'Reviewer access is required.';
 end if;
 select * into v_task from public.tasks where id=p_task_id for update;
 if not found or v_task.cancelled_at is not null then raise exception 'Task is unavailable or cancelled.'; end if;
 if p_notes is null or length(btrim(p_notes)) not between 10 and 2000 then
  raise exception 'Enter a reason and feedback in 10–2,000 characters.';
 end if;
 if v_task.status<>'completed' then
  perform public.end_officer_task(p_task_id,p_notes);
 elsif p_scores is null then
  raise exception 'This task is already completed. Choose scores to add or adjust.';
 end if;
 if p_scores is null then return; end if;
 select array_agg(id order by id) into v_people from (
  select v_task.assigned_to id union select officer_id from public.officer_task_members
  where task_id=p_task_id and v_task.individual_peet
 ) people;
 if jsonb_typeof(p_scores) is distinct from 'array' then raise exception 'Provide one set of scores per participant.'; end if;
 if jsonb_array_length(p_scores)<>cardinality(v_people) then raise exception 'Provide one set of scores per participant.'; end if;
 if (select count(distinct (r->>'officer_id')::uuid) from jsonb_array_elements(p_scores) r)<>cardinality(v_people) then
  raise exception 'Each participant must appear exactly once.';
 end if;
 for v_row in select value from jsonb_array_elements(p_scores) loop
  v_officer:=(v_row->>'officer_id')::uuid;
  if v_officer is null or not(v_officer=any(v_people)) then raise exception 'This officer is not on the task.'; end if;
  v_eff:=(v_row->>'efficiency')::numeric; v_effect:=(v_row->>'effectiveness')::numeric; v_time:=(v_row->>'time')::numeric;
  if v_eff is null or v_eff not between 1 and 4 or round(v_eff,1)<>v_eff
   or v_effect is null or v_effect not between 1 and 4 or round(v_effect,1)<>v_effect
   or v_time is null or v_time not between 1 and 4 or round(v_time,1)<>v_time then
   raise exception 'Each PEET score must be between 1.0 and 4.0, in steps of 0.1.';
  end if;
  if v_task.individual_peet then
   insert into public.peet_evaluations(task_id,officer_id,evaluated_by,efficiency,effectiveness,time,feedback_notes)
   values(p_task_id,v_officer,auth.uid(),v_eff,v_effect,v_time,btrim(p_notes))
   on conflict(task_id,officer_id) do update set evaluated_by=excluded.evaluated_by,efficiency=excluded.efficiency,
    effectiveness=excluded.effectiveness,time=excluded.time,feedback_notes=excluded.feedback_notes,evaluated_at=now();
   -- Update only existing reflections; do not invent a submission or AI recommendation.
   update public.gea_peet_tasks set status='approved',approved_by=auth.uid(),approved_at=now(),
    approved_scores=jsonb_build_object('efficiency',v_eff,'effectiveness',v_effect,'time',v_time),version=version+1
    where task_id=p_task_id and student_id=v_officer;
  else
   perform public.evaluate_officer_task(p_task_id,v_eff,v_effect,v_time,btrim(p_notes));
  end if;
 end loop;
end $$;
revoke all on function public.complete_officer_task(uuid,text,jsonb),public.check_peet_reviewer(),public.guard_officer_task_end(),public.end_officer_task(uuid,text) from public,anon,authenticated;
grant execute on function public.complete_officer_task(uuid,text,jsonb),public.end_officer_task(uuid,text) to authenticated;
-- Reviewers need all participant scores when managing their own collaboration.
drop policy if exists officer_evaluations_read on public.peet_evaluations;
create policy officer_evaluations_read on public.peet_evaluations for select to authenticated using(
 (officer_id is null and public.can_read_officer_task(task_id)) or
 (public.has_officer_access() and (public.is_peet_admin() or officer_id=auth.uid() or public.gea_peet_can_review(task_id)))
);
commit;
