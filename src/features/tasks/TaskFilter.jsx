import { FILTERS } from "./taskReducer";
import styles from "./TaskFilter.module.css";

const OPTIONS = [
  { value: FILTERS.ALL, label: "All" },
  { value: FILTERS.ACTIVE, label: "Active" },
  { value: FILTERS.COMPLETED, label: "Completed" },
];

export default function TaskFilter({ value, onChange }) {
  return (
    <div className={styles.group} role="tablist" aria-label="Filter tasks">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          role="tab"
          aria-selected={value === option.value}
          className={`${styles.tab} ${value === option.value ? styles.active : ""}`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
