export const FILTERS = {
  ALL: "ALL",
  ACTIVE: "ACTIVE",
  COMPLETED: "COMPLETED",
};

export const PRIORITIES = {
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  HIGH: "HIGH",
};

export const initialTaskState = {
  tasks: [],
  filter: FILTERS.ALL,
  activeTaskId: null,
};

export function createTask({ title, notes = "", priority = PRIORITIES.MEDIUM, estimateMinutes = 25 }) {
  return {
    id: crypto.randomUUID(),
    title,
    notes,
    completed: false,
    completedAt: null,
    priority,
    estimateMinutes,
    loggedMinutes: 0,
    createdAt: new Date().toISOString(),
  };
}

export function taskReducer(state, action) {
  switch (action.type) {
    case "SET_TASKS":
      return { ...state, tasks: action.payload };

    case "ADD_TASK":
      return { ...state, tasks: [action.payload, ...state.tasks] };

    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? { ...task, ...action.payload } : task
        ),
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? {
                ...task,
                completed: !task.completed,
                completedAt: task.completed ? null : action.payload.completedAt,
              }
            : task
        ),
      };

    case "SET_ACTIVE_TASK":
      return { ...state, activeTaskId: action.payload };

    case "COMPLETE_TASK_AND_LOG": {
      const { taskId, minutes, completedAt } = action.payload;
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === taskId
            ? { ...task, completed: true, completedAt, loggedMinutes: task.loggedMinutes + minutes }
            : task
        ),
        activeTaskId: state.activeTaskId === taskId ? null : state.activeTaskId,
      };
    }

    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter((task) => task.id !== action.payload) };

    case "CLEAR_COMPLETED":
      return { ...state, tasks: state.tasks.filter((task) => !task.completed) };

    case "SET_FILTER":
      return { ...state, filter: action.payload };

    default:
      return state;
  }
}
