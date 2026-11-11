import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import { FILTERS, initialTaskState, taskReducer } from "../features/tasks/taskReducer";
import { TIMER_MODES, durationFor, formatClock } from "../features/timer/timerConfig";

const STORAGE_KEY = "sprintboard:state:v1";

const TasksContext = createContext(null);

function armedSecondsFor(mode, taskId, tasks) {
  if (mode === "FOCUS" && taskId) {
    const task = tasks.find((item) => item.id === taskId);
    if (task) return task.estimateMinutes * 60;
  }
  return durationFor(mode);
}

function loadInitialState(defaults) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;

    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object") return defaults;

    const tasks = Array.isArray(saved.tasks)
      ? saved.tasks.filter(
          (item) => item && typeof item.id === "string" && typeof item.title === "string"
        )
      : [];

    const filter = Object.values(FILTERS).includes(saved.filter)
      ? saved.filter
      : defaults.filter;

    const activeTaskId =
      typeof saved.activeTaskId === "string" && tasks.some((task) => task.id === saved.activeTaskId)
        ? saved.activeTaskId
        : null;

    return { ...defaults, tasks, filter, activeTaskId };
  } catch (error) {
    console.warn("SprintBoard: could not read saved state.", error);
    return defaults;
  }
}

export function TasksProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialTaskState, loadInitialState);

  const [timerMode, setTimerMode] = useState("FOCUS");
  const [timeLeft, setTimeLeft] = useState(() =>
    armedSecondsFor("FOCUS", state.activeTaskId, state.tasks)
  );
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsDone, setSessionsDone] = useState(0);
  const [timerMessage, setTimerMessage] = useState("");
  const endsAtRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn("SprintBoard: could not save state.", error);
    }
  }, [state]);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endsAtRef.current - Date.now()) / 1000));

      if (remaining <= 0) {
        clearInterval(intervalId);
        endsAtRef.current = null;
        setIsRunning(false);

        const finishedMode = timerMode;
        const nextMode = finishedMode === "FOCUS" ? "BREAK" : "FOCUS";
        setTimerMode(nextMode);
        setTimeLeft(durationFor(nextMode));

        if (finishedMode === "FOCUS") {
          setSessionsDone((count) => count + 1);

          const activeTask = state.tasks.find((task) => task.id === state.activeTaskId);
          if (activeTask && !activeTask.completed) {
            dispatch({
              type: "COMPLETE_TASK_AND_LOG",
              payload: {
                taskId: state.activeTaskId,
                minutes: activeTask.estimateMinutes,
                completedAt: new Date().toISOString(),
              },
            });
            setTimerMessage(
              `🎉 Focus complete — "${activeTask.title}" marked as completed (+${activeTask.estimateMinutes}m)`
            );
          } else if (activeTask) {
            setTimerMessage(`Focus complete — "${activeTask.title}" was already completed`);
          } else {
            setTimerMessage("Pomodoro session complete — no task selected");
          }
        } else {
          setTimerMessage("Break over — back to focus");
        }
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning, timerMode, state.tasks, state.activeTaskId, dispatch]);

  useEffect(() => {
    if (!timerMessage) return;

    const timeoutId = setTimeout(() => setTimerMessage(""), 5000);
    return () => clearTimeout(timeoutId);
  }, [timerMessage]);

  useEffect(() => {
    if (!isRunning) return;

    document.title = `⏳ ${formatClock(timeLeft)} · ${TIMER_MODES[timerMode].label} — SprintBoard`;
    return () => {
      document.title = "SprintBoard — Agile Task & Time Tracker";
    };
  }, [isRunning, timeLeft, timerMode]);

  const startTimer = useCallback(() => {
    endsAtRef.current = Date.now() + timeLeft * 1000;
    setIsRunning(true);
  }, [timeLeft]);

  const pauseTimer = useCallback(() => {
    setIsRunning(false);
  }, []);

  const resetTimer = useCallback(() => {
    setIsRunning(false);
    endsAtRef.current = null;
    setTimeLeft(armedSecondsFor(timerMode, state.activeTaskId, state.tasks));
  }, [timerMode, state.activeTaskId, state.tasks]);

  const switchTimerMode = useCallback(
    (nextMode) => {
      if (nextMode === timerMode) return;
      setTimerMode(nextMode);
      setIsRunning(false);
      endsAtRef.current = null;
      setTimeLeft(armedSecondsFor(nextMode, state.activeTaskId, state.tasks));
    },
    [timerMode, state.activeTaskId, state.tasks]
  );

  const selectTask = useCallback(
    (taskId) => {
      dispatch({ type: "SET_ACTIVE_TASK", payload: taskId || null });

      if (isRunning) return;

      if (!taskId) {
        setTimeLeft(durationFor(timerMode));
        return;
      }
      setTimerMode("FOCUS");
      setTimeLeft(armedSecondsFor("FOCUS", taskId, state.tasks));
    },
    [dispatch, isRunning, timerMode, state.tasks]
  );

  const activeCount = state.tasks.filter((task) => !task.completed).length;

  const value = useMemo(
    () => ({
      tasks: state.tasks,
      filter: state.filter,
      activeTaskId: state.activeTaskId,
      activeCount,
      dispatch,
      timer: {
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
      },
    }),
    [
      state.tasks,
      state.filter,
      state.activeTaskId,
      activeCount,
      timeLeft,
      isRunning,
      timerMode,
      sessionsDone,
      timerMessage,
      dispatch,
      startTimer,
      pauseTimer,
      resetTimer,
      switchTimerMode,
      selectTask,
    ]
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error("useTasks must be used inside <TasksProvider>.");
  }
  return context;
}
