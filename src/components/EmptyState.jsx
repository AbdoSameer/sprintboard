import styles from "./EmptyState.module.css";

export default function EmptyState({ icon = "🗂️", title, hint, children }) {
  return (
    <div className={styles.box}>
      <p className={styles.icon} aria-hidden="true">
        {icon}
      </p>
      <h2 className={styles.title}>{title}</h2>
      {hint && <p className={styles.hint}>{hint}</p>}
      {children}
    </div>
  );
}
