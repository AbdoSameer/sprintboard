import { Link } from "react-router-dom";
import styles from "./TaskItem.module.css";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`${styles.item} ${task.completed ? styles.completed : ""}`}>
      <button
        type="button"
        className={styles.check}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? `Mark "${task.title}" as active` : `Mark "${task.title}" as completed`}
      >
        {task.completed ? "✓" : ""}
      </button>

      <Link to={`/tasks/${task.id}`} className={styles.title}>
        {task.title}
      </Link>

      <span className={`${styles.priority} ${styles[task.priority.toLowerCase()]}`}>
        {task.priority}
      </span>

      <span className={styles.time} title="Logged / estimated minutes">
        {task.loggedMinutes}/{task.estimateMinutes}m
      </span>

      <button
        type="button"
        className={styles.delete}
        onClick={() => onDelete(task.id)}
        aria-label={`Delete ${task.title}`}
      >
        ✕
      </button>
    </li>
  );
}
