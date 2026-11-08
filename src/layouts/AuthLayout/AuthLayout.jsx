import { Outlet } from "react-router";
import styles from "./AuthLayout.module.css";

export default function AuthLayout() {
  return (
    <>
      <div className={styles.layout}>
        <header className={styles.header}>
          <span className="brand">Basically ADP</span>
        </header>
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </>
  );
}
