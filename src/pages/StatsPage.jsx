import { Link } from "react-router-dom";
import { useTasks } from "../context/TasksContext";
import { PRIORITIES } from "../features/tasks/taskReducer";
import ProgressBar from "../components/ProgressBar";
import EmptyState from "../components/EmptyState";
import PageHeader from "../components/PageHeader";
import styles from "./StatsPage.module.css";

const PRIORITY_ORDER = [PRIORITIES.HIGH, PRIORITIES.MEDIUM, PRIORITIES.LOW];

export default function StatsPage() {
  const { tasks, dispatch } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const active = total - completed;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);
  const totalLogged = tasks.reduce((sum, task) => sum + task.loggedMinutes, 0);
  const totalEstimated = tasks.reduce((sum, task) => sum + task.estimateMinutes, 0);
  const overEstimate = totalEstimated > 0 && totalLogged > totalEstimated;

  const priorityRows = PRIORITY_ORDER.map((priority) => {
    const count = tasks.filter((task) => task.priority === priority).length;
    return {
      priority,
      count,
      share: total === 0 ? 0 : Math.round((count / total) * 100),
    };
  });

  function handleClearCompleted() {
    if (completed === 0) return;
    if (window.confirm(`Delete ${completed} completed task(s)? This cannot be undone.`)) {
      dispatch({ type: "CLEAR_COMPLETED" });
    }
  }

  if (total === 0) {
    return (
      <main>
        <PageHeader title="Sprint Stats" />
        <EmptyState
          icon="📊"
          title="Nothing to measure yet"
          hint="Add tasks on the Board and your stats will appear here automatically."
        >
          <Link to="/">← Go to Board</Link>
        </EmptyState>
      </main>
    );
  }

  return (
    <main>
      <PageHeader
        title="Sprint Stats"
        subtitle="Live numbers derived from your board — nothing is stored twice."
      />

      <div className={styles.grid}>
        <div className={styles.statCard}>
          <p className={styles.statValue}>{total}</p>
          <p className={styles.statLabel}>Total tasks</p>
        </div>
        <div className={styles.statCard}>
          <p className={styles.statValue}>{active}</p>
          <p className={styles.statLabel}>Active</p>
        </div>
        <div className={styles.statCard}>
          <p className={styles.statValue}>{completed}</p>
          <p className={styles.statLabel}>Completed</p>
        </div>
        <div className={styles.statCard}>
          <p className={styles.statValue}>{completionRate}%</p>
          <p className={styles.statLabel}>Completion rate</p>
        </div>
      </div>

      <section className={styles.card}>
        <h2>Time: logged vs estimated</h2>
        <ProgressBar value={totalLogged} max={totalEstimated} />
        <p className={styles.meta}>
          <strong>{totalLogged}m</strong> logged of <strong>{totalEstimated}m</strong> estimated
          {overEstimate ? " — over estimate ⚠️" : ""}
        </p>
      </section>

      <section className={styles.card}>
        <h2>Tasks by priority</h2>
        {priorityRows.map((row) => (
          <div key={row.priority} className={styles.barRow}>
            <span>{row.priority}</span>
            <div className={styles.barTrack}>
              <div
                className={`${styles.barFill} ${styles[row.priority.toLowerCase()]}`}
                style={{ width: `${row.share}%` }}
              />
            </div>
            <span className={styles.barCount}>{row.count}</span>
          </div>
        ))}
      </section>

      <button
        type="button"
        className={styles.clearBtn}
        onClick={handleClearCompleted}
        disabled={completed === 0}
      >
        Clear completed ({completed})
      </button>
    </main>
  );
}
