import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <main className={styles.page}>
      <p className={styles.code}>404</p>
      <h1>This sprint doesn&apos;t exist</h1>
      <p className={styles.hint}>
        The page you are looking for was moved or never existed.
      </p>
      <Link to="/" className={styles.backLink}>
        ← Back to Board
      </Link>
    </main>
  );
}
