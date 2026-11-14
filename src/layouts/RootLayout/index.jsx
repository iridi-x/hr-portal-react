import { Outlet, useNavigation } from "react-router";
import styles from "./index.module.css";
import Header from "../../components/Header";

export default function RootLayout() {
  const navigation = useNavigation();

  return (
    <div className={styles.layout}>
      <Header />
      <section className={styles.navigationMonitor} aria-live="polite">
        <span>
          navigation.state = <code>{navigation.state}</code>
        </span>
      </section>

      {/*
        // TODO
        // add the spinner instead of the code above when the componenet exists}
        //{navigation.state === "loading" && <Spinner label="Loading page..." />}Optional: stop quick flashes

On fast loads the spinner can flash for a split second. To show it only after 200ms, add this to .wrapper in the Spinner CSS:
animation: fade-in 0s 200ms both;
@keyframes fade-in { from { opacity: 0; } }
Loads under 200ms then show nothing. The side-thread called this class .wrap, but in the snippet I gave you it's .wrapper.
      */}

      <Outlet />
    </div>
  );
}
