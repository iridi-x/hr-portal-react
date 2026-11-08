import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
//import { login } from "../../features/auth/authApi";
import { loginUser } from "../../features/auth/authSlice";
import styles from "./LoginPage.module.css";
import { useLocation, useNavigate, Navigate, Link } from "react-router";
import FormField from "../../components/FormField";
//: after successful login thunk we need to
// const from = location.state?.from?.pathname ?? "/dashboard"
// navigate(from, {replace: true });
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

  if (status === "authenticated") return <Navigate to={from} replace />;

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
      <section className="container">
        <form className={styles.form} onSubmit={handleSubmit}>
          <p>Please login to continue</p>
          <div className="field-group">
            <FormField
              id="email"
              label="Email"
              name="email"
              className="field"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setError(false);
                setEmail(e.target.value);
              }}
              required
            />
          </div>
          <div className="field-group">
            <FormField
              id="password"
              label="Password"
              name="password"
              className="field"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setError(false);
                setPassword(e.target.value);
              }}
              required
            />
            <p className="hint">
              Don't have an account? <Link to="/signup">Sign up</Link>
            </p>
          </div>

          {error && (
            <p role="alert" className="form-error">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-primary" disabled={pending}>
            {pending ? "Logging in..." : "Login"}
          </button>
        </form>
      </section>
    </>
  );
}
