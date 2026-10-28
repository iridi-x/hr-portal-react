import { NavLink, Outlet, useNavigation } from "react-router";
import styles from "./index.module.css";
import { logoutUser } from "../../features/auth/authSlice";
import { useDispatch } from "react-redux";

const navClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

export default function RootLayout() {
  const navigation = useNavigation();
  const dispach = useDispatch();

  return (
    <main className={styles.header}>
      <div> this is the root layout</div>

      <nav aria-label="Primary Navigation" className="nav-items ">
        <NavLink className={navClass} to="/homepage">
          Home
        </NavLink>
        <NavLink className={navClass} to="/dashboard">
          my leave
        </NavLink>
        <button onClick={() => dispach(logoutUser())}>Logout </button>
      </nav>
      <section className="navigation-monitor" aria-live="polite">
        <span>
          navigation.state = <code>{navigation.state}</code>
        </span>
      </section>

      <Outlet />
    </main>
  );
}
