-- Run after officer-task-participant-removal.sql and officer-task-manual-completion.sql.
begin;
create or replace function public.guard_officer_task_members()
returns trigger language plpgsql security definer set search_path='' as $$
declare v_task public.tasks; v_task_id uuid; begin
 if tg_op='UPDATE' then raise exception 'Remove and add a participant instead of changing membership identity.'; end if;
 if tg_op='DELETE' then v_task_id:=old.task_id; else v_task_id:=new.task_id; end if;
 select * into v_task from public.tasks where id=v_task_id for update;
 -- Active reviewers may add or remove participants on any open task.
 if found and public.has_officer_access() and public.is_peet_admin()
  and v_task.status in ('in_progress','submitted') and v_task.cancelled_at is null then
  if tg_op='DELETE' then return old; end if;
  if new.officer_id=v_task.assigned_to or not public.is_task_officer(new.officer_id) then
   raise exception 'Choose another active officer. Teachers and advisors cannot join officer tasks.';
  end if;
  return new;
 end if;
 if not public.has_officer_access() or not found or v_task.created_by<>auth.uid() or (v_task.assigned_to<>auth.uid() and not public.is_peet_admin())
  or v_task.status<>'in_progress' or v_task.cancelled_at is not null then
  raise exception 'Only the creator can change people on their own in-progress task.';
 end if;
 if tg_op='INSERT' then
  if new.officer_id=v_task.assigned_to or not public.is_task_officer(new.officer_id) then
   raise exception 'Choose another active officer. Teachers and advisors cannot join officer tasks.';
  end if;
  return new;
 end if;
 return old;
end $$;

create or replace function public.add_officer_task_participant(p_task_id uuid,p_officer_id uuid)
returns void language plpgsql security definer set search_path='' as $$
declare v_task public.tasks; begin
 if auth.uid() is null or not public.has_officer_access() or not public.is_peet_admin() then
  raise exception 'Reviewer access is required to add a task participant.';
 end if;
 select * into v_task from public.tasks where id=p_task_id for update;
 if not found or v_task.cancelled_at is not null or v_task.status not in ('in_progress','submitted') then
  raise exception 'Participants can only be added to an open task.';
 end if;
 if p_officer_id is null or not public.is_task_officer(p_officer_id) then
  raise exception 'Choose an active officer. Teachers and advisors cannot join officer tasks.';
 end if;
 if p_officer_id=v_task.assigned_to or exists(select 1 from public.officer_task_members where task_id=p_task_id and officer_id=p_officer_id) then
  raise exception 'This officer is already on the task.';
 end if;
 if (select count(*) from public.officer_task_members where task_id=p_task_id)>=99 then
  raise exception 'A task can have at most 100 participants.';
 end if;
 if exists(select 1 from public.peet_evaluations where task_id=p_task_id and officer_id is null) then
  raise exception 'This task has a historical shared score. Create a new task for additional participants.';
 end if;
 insert into public.officer_task_members(task_id,officer_id) values(p_task_id,p_officer_id);
 -- Also upgrade submitted solo tasks; the insert trigger only upgrades in-progress tasks.
 update public.tasks set individual_peet=true where id=p_task_id and not individual_peet;
end $$;
revoke all on function public.add_officer_task_participant(uuid,uuid),public.guard_officer_task_members() from public,anon,authenticated;
grant execute on function public.add_officer_task_participant(uuid,uuid) to authenticated;
commit;
