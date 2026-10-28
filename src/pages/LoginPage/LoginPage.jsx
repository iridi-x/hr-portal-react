import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
//import { login } from "../../features/auth/authApi";
import { loginUser } from "../../features/auth/authSlice";
import styles from "./LoginPage.module.css";
import { useLocation, useNavigate } from "react-router";
// after successful login thunk we need to
// const from = location.state?.from?.pathname ?? "/dashboard"
// navigate(from, {replace: true });
//
// TODO:
//  1. Create Thunkk
//  2. Add Form state and Validation
//
//

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname ?? "/homepage";

  const status = useSelector((s) => s.auth.status);
  if (status === "authenticated") return navigate(from, { replace: true });

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      await dispatch(loginUser(email, password));
      navigate(from, { replace: true });
    } catch (e) {
      console.log("error: ", e);
      setError("The email and password does not match....");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <section className="">
        <p>Please login</p>
        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setError(false);
              setEmail(e.target.value);
            }}
            required
          />
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="password"
            value={password}
            onChange={(e) => {
              setError(false);
              setPassword(e.target.value);
            }}
            required
          />

          {error && <p role="alert">{error}</p>}
          <button
            type="submit"
            className={styles.primaryButton}
            disabled={pending}
          >
            {pending ? "Logging in..." : "Login"}
          </button>
        </form>
      </section>
    </>
  );
}
