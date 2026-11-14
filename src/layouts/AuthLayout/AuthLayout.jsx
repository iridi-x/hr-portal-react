import { Outlet } from "react-router";
import styles from "./AuthLayout.module.css";
import Logo from "../../components/Logo";

export default function AuthLayout() {
  return (
    <>
      <div className={styles.layout}>
        <header className={styles.header}>
          <Logo />
        </header>
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </>
  );
}
