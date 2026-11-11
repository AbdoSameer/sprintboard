import { BrowserRouter, Route, Routes } from "react-router-dom";
import { TasksProvider } from "./context/TasksContext";
import Layout from "./pages/Layout";
import BoardPage from "./pages/BoardPage";
import TaskDetailsPage from "./pages/TaskDetailsPage";
import TimerPage from "./pages/TimerPage";
import StatsPage from "./pages/StatsPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <TasksProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<BoardPage />} />
            <Route path="tasks/:taskId" element={<TaskDetailsPage />} />
            <Route path="timer" element={<TimerPage />} />
            <Route path="stats" element={<StatsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TasksProvider>
  );
}
