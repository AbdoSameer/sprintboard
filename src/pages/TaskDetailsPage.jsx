import { Link, useNavigate, useParams } from "react-router-dom";
import { useTasks } from "../context/TasksContext";
import TaskForm from "../features/tasks/TaskForm";
import ProgressBar from "../components/ProgressBar";
import EmptyState from "../components/EmptyState";
import styles from "./TaskDetailsPage.module.css";

export default function TaskDetailsPage() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const { tasks, dispatch } = useTasks();

  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return (
      <main>
        <EmptyState
          icon="🕵️"
          title="Task not found"
          hint="It may have been deleted, or the link is stale."
        >
          <Link to="/">← Back to Board</Link>
        </EmptyState>
      </main>
    );
  }

  const remaining = Math.max(0, task.estimateMinutes - task.loggedMinutes);
  const createdDate = new Date(task.createdAt).toLocaleDateString(undefined, {
    dateStyle: "medium",
  });

  function handleSave(values) {
    dispatch({ type: "UPDATE_TASK", payload: { id: task.id, ...values } });
    navigate("/");
  }

  function handleDelete() {
    dispatch({ type: "DELETE_TASK", payload: task.id });
    navigate("/");
  }

  return (
    <main>
      <Link to="/" className={styles.back}>
        ← Back to Board
      </Link>

      <section className={styles.card}>
        <div className={styles.titleRow}>
          <h1 className={`${styles.title} ${task.completed ? styles.done : ""}`}>{task.title}</h1>
          <span className={`${styles.chip} ${task.completed ? styles.chipDone : ""}`}>
            {task.completed ? "Completed" : "Active"}
          </span>
        </div>

        <div className={styles.chips}>
          <span className={styles.chip}>Priority: {task.priority}</span>
          <span className={styles.chip}>Created: {createdDate}</span>
        </div>

        <div>
          <ProgressBar value={task.loggedMinutes} max={task.estimateMinutes} />
          <p className={styles.meta}>
            <strong>{task.loggedMinutes}m</strong> logged · <strong>{remaining}m</strong>{" "}
            remaining of {task.estimateMinutes}m estimate
          </p>
        </div>

        {task.notes && <p className={styles.notes}>{task.notes}</p>}
      </section>

      <section className={styles.card}>
        <h2 className={styles.sectionTitle}>Edit task</h2>
        <TaskForm
          key={task.id}
          initialTask={task}
          submitLabel="Save Changes"
          onSubmit={handleSave}
          onCancel={() => navigate("/")}
        />
      </section>

      <button type="button" className={styles.deleteBtn} onClick={handleDelete}>
        Delete task
      </button>
    </main>
  );
}
