import { Outlet } from "react-router";
import { useSelector } from "react-redux";
import styles from "./HomePage.module.css";

export default function HomePage() {
  const permissions = useSelector((s) => s.auth.permissions);
  const awaitingRole = permissions.length === 0;

  return (
    <>
      <div className={styles.main}>
        {awaitingRole ? (
          <p role="status">
            Your account has been created and is waiting for an admin to assign
            you a role. Check back once you've been set up.
          </p>
        ) : (
          "This is the home page"
        )}
      </div>
      <Outlet />
    </>
  );
}
