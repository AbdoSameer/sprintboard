import { useState } from "react";
import { PRIORITIES } from "./taskReducer";
import styles from "./TaskForm.module.css";

export default function TaskForm({ initialTask, onSubmit, onCancel, submitLabel = "Add Task" }) {
  const [title, setTitle] = useState(initialTask?.title ?? "");
  const [notes, setNotes] = useState(initialTask?.notes ?? "");
  const [priority, setPriority] = useState(initialTask?.priority ?? PRIORITIES.MEDIUM);
  const [estimateMinutes, setEstimateMinutes] = useState(String(initialTask?.estimateMinutes ?? 25));
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task title");
      return;
    }

    const estimate = Number(estimateMinutes);
    if (!Number.isFinite(estimate) || estimate < 1 || estimate > 600) {
      setError("Estimate must be between 1 and 600 minutes");
      return;
    }

    onSubmit({
      title: title.trim(),
      notes: notes.trim(),
      priority,
      estimateMinutes: estimate,
    });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <label className={styles.fullRow}>
        Title
        <input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
          placeholder="e.g. Fix login redirect bug"
          autoFocus
        />
      </label>

      <label>
        Priority
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          {Object.values(PRIORITIES).map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>

      <label>
        Estimate (minutes)
        <input
          type="number"
          min="1"
          max="600"
          value={estimateMinutes}
          onChange={(e) => {
            setEstimateMinutes(e.target.value);
            setError("");
          }}
        />
      </label>

      <label className={styles.fullRow}>
        Notes (optional)
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Context, links or acceptance criteria…"
        />
      </label>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={`${styles.actions} ${styles.fullRow}`}>
        <button type="button" className={styles.cancelBtn} onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className={styles.saveBtn}>
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
