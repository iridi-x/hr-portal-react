import { Outlet } from "react-router";
import styles from "./HomePage.module.css";

export default function HomePage() {
  return (
    <>
      <div className={styles.main}>This is the home page</div>
      <Outlet />
    </>
  );
}
