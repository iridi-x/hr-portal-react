import darkBgLogo from "../../assets/basically-adp-logo-dark-bg.svg";
import lightBgLogo from "../../assets/basically-adp-logo.svg";
import styles from "./index.module.css";

const logos = {
  dark: darkBgLogo,
  light: lightBgLogo,
};

// variant = the background the logo sits on: "dark" (default) or "light"
export default function Logo({ variant = "dark" }) {
  return (
    <img src={logos[variant]} alt="Basically ADP" className={styles.logo} />
  );
}
