import { Outlet, useNavigation } from "react-router";
import styles from "./index.module.css";
import { logoutUser } from "../../features/auth/authSlice";
import { useDispatch } from "react-redux";
import PrimaryNav from "../../components/PrimaryNav";

export default function RootLayout() {
  const navigation = useNavigation();
  const dispach = useDispatch();

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <span className="brand">Basically ADP</span>
        <PrimaryNav />

        <button className="btn" onClick={() => dispach(logoutUser())}>
          Logout
        </button>
      </header>

      <section className={styles.navigationMonitor} aria-live="polite">
        <span>
          navigation.state = <code>{navigation.state}</code>
        </span>
      </section>

      <Outlet />
    </div>
  );
}
