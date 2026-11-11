import { NavLink } from "react-router-dom";
import { useTasks } from "../context/TasksContext";
import TimerChip from "./TimerChip";
import styles from "./Navbar.module.css";

const LINKS = [
  { to: "/", label: "Board", end: true },
  { to: "/timer", label: "Focus Timer" },
  { to: "/stats", label: "Stats" },
];

export default function Navbar() {
  const { activeCount } = useTasks();

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <NavLink to="/" end className={styles.brand}>
          📋 SprintBoard
        </NavLink>

        <div className={styles.links}>
          {LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ""}`}
            >
              {label}
              {to === "/" && activeCount > 0 && (
                <span className={styles.badge}>{activeCount}</span>
              )}
            </NavLink>
          ))}
        </div>

        <TimerChip />
      </nav>
    </header>
  );
}
