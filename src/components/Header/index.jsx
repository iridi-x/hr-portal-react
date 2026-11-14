import PrimaryNav from "../../components/PrimaryNav";
import { logoutUser } from "../../features/auth/authSlice";
import styles from "./index.module.css";
import { useDispatch } from "react-redux";
import logo from "../../assets/basically-adp-logo-dark-bg.svg";

export default function Header() {
  const dispach = useDispatch();
  return (
    <header className={styles.header}>
      <img src={logo} alt="Basically ADP" className={styles.logo} />
      <div className={styles.row}>
        <PrimaryNav />

        <button className="btn" onClick={() => dispach(logoutUser())}>
          Logout
        </button>
      </div>
    </header>
  );
}
