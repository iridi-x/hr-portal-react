import { Outlet, useNavigation } from "react-router";
import styles from "./index.module.css";
import Header from "../../components/Header";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function RootLayout() {
  const navigation = useNavigation();

  return (
    <div className={styles.layout}>
      <Header />
      {navigation.state === "loading" && (
        <LoadingSpinner label="Loading page…" />
      )}
      <Outlet />
    </div>
  );
}
