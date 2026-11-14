import PrimaryNav from "../../components/PrimaryNav";
import Logo from "../../components/Logo";
import { logoutUser } from "../../features/auth/authSlice";
import styles from "./index.module.css";
import { useDispatch } from "react-redux";

export default function Header() {
  const dispatch = useDispatch();
  return (
    <header className={styles.header}>
      <Logo />
      <div className={styles.row}>
        <PrimaryNav />

        <button className="btn" onClick={() => dispatch(logoutUser())}>
          Logout
        </button>
      </div>
    </header>
  );
}
