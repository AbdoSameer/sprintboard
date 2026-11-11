import FocusTimer from "../features/timer/FocusTimer";
import PageHeader from "../components/PageHeader";

export default function TimerPage() {
  return (
    <main>
      <PageHeader
        title="Focus Timer"
        subtitle="Pomodoro sessions that log time straight into your tasks."
      />
      <FocusTimer />
    </main>
  );
}
