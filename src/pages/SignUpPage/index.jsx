import { useState } from "react";
import styles from "./index.module.css";
import { useNavigate, Link } from "react-router";
import FormField from "../../components/FormField";

export default function SignUpPage() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState(null);
  const [pending, setPending] = useState(null);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    // check passwords
    if (form.password !== form.confirmPassword) {
      setError("The passwords you entered do not match");
      return;
    }

    setPending(true);
    // create the new account
    try {
      console.log("create the account with details: ", { ...form });
      navigate("/login", { replace: true });
    } catch (e) {
      setError("Could not create your account: ", e);
    } finally {
      setPending(false);
    }
  }

  function handleChange(e) {
    setError(null);
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  const passwordMismatch =
    form.confirmPassword !== "" && form.password !== form.confirmPassword;

  return (
    <section className="container stack">
      <h2>Welcome!</h2>
      <h3>Enter your information below to create an account</h3>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className="field-groups">
          {error && <div className="form-error">{error}</div>}
          <FormField
            id="first_name"
            label="First Name"
            type="text"
            autoComplete="given-name"
            value={form.first_name}
            onChange={handleChange}
            required
          />
          <FormField
            id="last_name"
            label="Last Name"
            type="text"
            autoComplete="family-name"
            value={form.last_name}
            onChange={handleChange}
            required
          />
          <FormField
            id="email"
            label="Email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <FormField
            id="password"
            label="Password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            minLength={1}
            maxLength={20}
            onChange={handleChange}
            required
            pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
          />
          <FormField
            id="confirmPassword"
            label="Confim Password"
            type="password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
        </div>
        {passwordMismatch && (
          <p className="form-error">Passwords do not match.</p>
        )}
        <p className="hint">
          Already have an account? <Link to="/loginin">Sign in</Link>
        </p>
        <button className="btn" type="submit">
          Create Account
        </button>
      </form>
    </section>
  );
}
