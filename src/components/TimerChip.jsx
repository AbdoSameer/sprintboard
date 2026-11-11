import { Link } from "react-router-dom";
import { useTasks } from "../context/TasksContext";
import { durationFor, formatClock } from "../features/timer/timerConfig";
import styles from "./TimerChip.module.css";

export default function TimerChip() {
  const { timer } = useTasks();
  const { timeLeft, isRunning, timerMode, startTimer, pauseTimer } = timer;

  const isActive = isRunning || timeLeft < durationFor(timerMode);
  if (!isActive) return null;

  return (
    <div className={styles.chip}>
      <Link to="/timer" className={styles.clock} title="Open Focus Timer">
        ⏳ {formatClock(timeLeft)}
      </Link>
      <button
        type="button"
        className={styles.toggle}
        onClick={isRunning ? pauseTimer : startTimer}
        aria-label={isRunning ? "Pause timer" : "Resume timer"}
      >
        {isRunning ? "❚❚" : "▶"}
      </button>
    </div>
  );
}
