import styles from "./index.module.css";

export default function LoadingSpinner({ label = "Loading…" }) {
  return (
    <div className={styles.wrapper} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      <span className={styles.srOnly}>{label}</span>
    </div>
  );
}
