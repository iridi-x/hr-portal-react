import { NavLink, Outlet, useNavigation } from "react-router";

const navClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

export default function RootLayout() {
  const navigation = useNavigation();

  return (
    <main>
      <div> this is the root layout</div>

      <nav aria-label="Primary Navigation">
        <ul className="nav-items">
          <li>
            <NavLink className={navClass} to="/">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink className={navClass} to="/dashboard">
              my leave
            </NavLink>
          </li>
        </ul>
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
