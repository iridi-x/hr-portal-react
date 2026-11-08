import { NavLink } from "react-router";
import styles from "./index.module.css";
import useCan from "../../hooks/useCan";

const NAV_ITEMS = [
  { to: "/homepage", label: "Home" },
  { to: "/myleave", label: "My Leave", permission: "leave:read" },
  { to: "/manageleave", label: "Manage Leave", permission: "leave:approve" },
  { to: "/employees", label: "Employees", permission: "employees:view" },
];

const navClass = ({ isActive }) =>
  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;

export default function PrimaryNav() {
  const can = useCan();

  return (
    <nav aria-label="Primary Navigation" className={styles.navItems}>
      {NAV_ITEMS.filter((item) => can(item.permission)).map((item) => (
        <NavLink className={navClass} key={item.to} to={item.to}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
