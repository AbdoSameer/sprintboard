import { useState } from "react";
import { useTasks } from "../context/TasksContext";
import { createTask, FILTERS } from "../features/tasks/taskReducer";
import TaskFilter from "../features/tasks/TaskFilter";
import TaskForm from "../features/tasks/TaskForm";
import TaskList from "../features/tasks/TaskList";
import EmptyState from "../components/EmptyState";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import styles from "./BoardPage.module.css";

export default function BoardPage() {
  const { tasks, filter, dispatch } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const visibleTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === FILTERS.ACTIVE
        ? !task.completed
        : filter === FILTERS.COMPLETED
          ? task.completed
          : true;
    const matchesSearch = !query || task.title.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  const completedCount = tasks.filter((task) => task.completed).length;

  function handleAddTask(values) {
    dispatch({ type: "ADD_TASK", payload: createTask(values) });
    setIsModalOpen(false);
  }

  function handleToggle(id) {
    dispatch({
      type: "TOGGLE_TASK",
      payload: { id, completedAt: new Date().toISOString() },
    });
  }

  function handleDelete(id) {
    dispatch({ type: "DELETE_TASK", payload: id });
  }

  return (
    <main>
      <PageHeader
        title="Task Board"
        subtitle={`${tasks.length} tasks · ${completedCount} completed`}
        action={
          <button type="button" className={styles.addBtn} onClick={() => setIsModalOpen(true)}>
            + Add Task
          </button>
        }
      />

      <div className={styles.toolbar}>
        <TaskFilter
          value={filter}
          onChange={(nextFilter) => dispatch({ type: "SET_FILTER", payload: nextFilter })}
        />
        <input
          className={styles.search}
          type="search"
          placeholder="Search tasks…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search tasks"
        />
      </div>

      {tasks.length === 0 ? (
        <EmptyState
          icon="📋"
          title="No tasks yet"
          hint="Add your first task to start your sprint."
        >
          <button type="button" className={styles.addBtn} onClick={() => setIsModalOpen(true)}>
            + Add your first task
          </button>
        </EmptyState>
      ) : visibleTasks.length === 0 ? (
        <EmptyState
          icon="🔍"
          title="No matching tasks"
          hint="Try a different filter or search term."
        />
      ) : (
        <TaskList tasks={visibleTasks} onToggle={handleToggle} onDelete={handleDelete} />
      )}

      {isModalOpen && (
        <Modal title="New Task" onClose={() => setIsModalOpen(false)}>
          <TaskForm
            submitLabel="Add Task"
            onSubmit={handleAddTask}
            onCancel={() => setIsModalOpen(false)}
          />
        </Modal>
      )}
    </main>
  );
}
