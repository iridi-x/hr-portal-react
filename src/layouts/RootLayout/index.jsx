import { NavLink, Outlet, useNavigation } from "react-router";
import styles from "./index.module.css";
import { logoutUser } from "../../features/auth/authSlice";
import { useDispatch } from "react-redux";

const navClass = ({ isActive }) =>
  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;

export default function RootLayout() {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <span className="brand">Basically ADP</span>

        <nav aria-label="Primary Navigation" className={styles.navItems}>
          <NavLink className={navClass} to="/homepage">
            Home
          </NavLink>
          <NavLink className={navClass} to="/dashboard">
            my leave
          </NavLink>
          <button className="btn" onClick={() => dispatch(logoutUser())}>
            Logout
          </button>
        </nav>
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
