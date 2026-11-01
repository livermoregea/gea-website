"use client";

import { useState } from "react";
import { officerTaskPeople, type OfficerTask, type PeetEvaluation } from "@/lib/peet";
import styles from "./officerboard.module.css";

export default function OfficerTaskCompletion({ task, peopleNames, evaluations, busy, onCancel, onSave }: {
  task: OfficerTask; peopleNames: Record<string, string>; evaluations: PeetEvaluation[]; busy: boolean;
  onCancel: () => void; onSave: (rpc: string, args: Record<string, unknown>, message: string) => void;
}) {
  const completed = task.status === "completed";
  const [withScores, setWithScores] = useState(true);
  const people = task.individual_peet ? officerTaskPeople(task) : [task.assigned_to];
  return <form className={styles.form} onSubmit={event => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    onSave("complete_officer_task", {
      p_task_id: task.id, p_notes: fields.get("notes"),
      p_scores: withScores ? people.map(id => ({
        officer_id: id,
        ...Object.fromEntries((["efficiency", "effectiveness", "time"] as const).map(pillar => [pillar, Number(fields.get(`${id}-${pillar}`))])),
      })) : null,
    }, withScores ? "Task completed and PEET scores saved." : "Task completed without adding PEET scores.");
  }}>
    <h2 className={styles.modalTitle}>{completed ? "Add or adjust PEET scores" : "End this task"}</h2>
    <p>{task.title}</p>
    <p>You can enter PEET scores whether or not work or reflections have been submitted. Collaborative tasks receive a separate score for each participant.</p>
    <fieldset disabled={busy}>
      {!completed && <label>Completion option<select value={withScores ? "scored" : "unscored"} onChange={event => setWithScores(event.target.value === "scored")}>
        <option value="scored">Complete with PEET scores</option>
        <option value="unscored">Complete without a PEET score</option>
      </select></label>}
      {withScores && people.map(id => {
        const evaluation = evaluations.find(row => row.task_id === task.id && (task.individual_peet ? row.officer_id === id : !row.officer_id));
        return <fieldset key={id}><legend>{peopleNames[id] || "Officer"} · PEET scores · 1.0–4.0 (3.0 = Meets Expectations)</legend>
          <div className={styles.scoreInputs}>{(["efficiency", "effectiveness", "time"] as const).map(pillar => <label key={pillar}>{pillar[0].toUpperCase() + pillar.slice(1)}<input name={`${id}-${pillar}`} type="number" required min="1" max="4" step="0.1" defaultValue={evaluation?.[pillar] ?? ""} /></label>)}</div>
        </fieldset>;
      })}
      <label>{withScores ? "Reason and feedback" : "Reason"}<textarea name="notes" required minLength={10} maxLength={2000} rows={4} defaultValue={completed ? task.end_notes ?? "" : ""} /></label>
    </fieldset>
    {withScores && <p>These scores count toward each officer’s overall PEET score. Existing scores are replaced when you save.</p>}
    <div className={styles.modalActions}><button type="button" className={styles.secondary} disabled={busy} onClick={onCancel}>{completed ? "Cancel" : "Keep task active"}</button><button className={styles.primary} disabled={busy}>{busy ? "Saving…" : completed ? "Save scores" : withScores ? "Complete and save scores" : "Complete without a score"}</button></div>
  </form>;
}
