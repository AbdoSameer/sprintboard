import { useTasks } from "../../context/TasksContext";
import { TIMER_MODES, formatClock } from "./timerConfig";
import styles from "./FocusTimer.module.css";

export default function FocusTimer() {
  const { tasks, activeTaskId, timer } = useTasks();
  const {
    timeLeft,
    isRunning,
    timerMode,
    sessionsDone,
    timerMessage,
    startTimer,
    pauseTimer,
    resetTimer,
    switchTimerMode,
    selectTask,
  } = timer;

  const activeTasks = tasks.filter((task) => !task.completed);

  return (
    <section className={styles.card}>
      <div className={styles.modes} role="tablist" aria-label="Timer mode">
        {Object.entries(TIMER_MODES).map(([key, config]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={timerMode === key}
            className={`${styles.modeTab} ${timerMode === key ? styles.modeActive : ""}`}
            onClick={() => switchTimerMode(key)}
          >
            {config.label} · {config.seconds / 60}m
          </button>
        ))}
      </div>

      <p
        className={`${styles.clock} ${
          timerMode === "FOCUS" ? styles.clockFocus : styles.clockBreak
        }`}
      >
        {formatClock(timeLeft)}
      </p>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.startBtn}
          onClick={isRunning ? pauseTimer : startTimer}
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button type="button" className={styles.resetBtn} onClick={resetTimer}>
          Reset
        </button>
      </div>

      {timerMessage && (
        <p className={styles.banner} role="status">
          {timerMessage}
        </p>
      )}

      <div className={styles.taskPicker}>
        <label htmlFor="timer-task">Log focus time to:</label>
        <select
          id="timer-task"
          value={activeTaskId ?? ""}
          onChange={(e) => selectTask(e.target.value || null)}
        >
          <option value="">— No task (free session) —</option>
          {activeTasks.map((task) => (
            <option key={task.id} value={task.id}>
              {task.title} ({task.loggedMinutes}m logged)
            </option>
          ))}
        </select>
        {activeTasks.length === 0 && (
          <p className={styles.hint}>
            No active tasks — add one on the Board to start logging time.
          </p>
        )}
        <p className={styles.hint}>
          Sessions completed this visit: <strong>{sessionsDone}</strong> · each finished focus
          session completes the selected task and logs its full estimated time.
        </p>
      </div>
    </section>
  );
}
