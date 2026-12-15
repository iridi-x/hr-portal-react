import { useState } from "react";
import FormField from "../FormField";
import { ROLE_PERMISSIONS } from "../../features/auth/permissions";
import styles from "./index.module.css";

const ROLES = Object.keys(ROLE_PERMISSIONS);
const DEPARTMENTS = ["Engineering", "HR", "Sales", "Operations"];

// `employee` is only read once (initial state). The parent passes
// key={employee.id} so switching employees mounts a fresh form.
export default function EmployeeForm({ employee, readOnly, onSave }) {
  const [form, setForm] = useState({
    first_name: employee.first_name ?? "",
    last_name: employee.last_name ?? "",
    email: employee.email ?? "",
    phone: employee.phone ?? "",
    title: employee.title ?? "",
    department: employee.department ?? "",
    role: employee.role ?? "employee",
    startDate: employee.startDate ?? "",
  });
  const [message, setMessage] = useState(null);
  const [pending, setPending] = useState(false);

  function handleChange(e) {
    setMessage(null);
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setPending(true);
    try {
      await onSave(form);
      setMessage({ ok: true, text: "Profile saved." });
    } catch (err) {
      setMessage({ ok: false, text: err.message ?? "Could not save profile." });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      {/* a disabled fieldset disables every input inside it */}
      <fieldset className={styles.grid} disabled={readOnly || pending}>
        <legend className="visually-hidden">Employee profile</legend>
        <FormField
          id="first_name"
          label="First name"
          value={form.first_name}
          onChange={handleChange}
          required
        />
        <FormField
          id="last_name"
          label="Last name"
          value={form.last_name}
          onChange={handleChange}
          required
        />
        <FormField
          id="email"
          label="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <FormField
          id="phone"
          label="Phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
        />
        <FormField
          id="title"
          label="Job title"
          value={form.title}
          onChange={handleChange}
        />
        <div className="field-group">
          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            className="field"
            value={form.department}
            onChange={handleChange}
          >
            <option value="">—</option>
            {DEPARTMENTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
        <div className="field-group">
          <label htmlFor="role">Role</label>
          <select
            id="role"
            name="role"
            className="field capitalize"
            value={form.role}
            onChange={handleChange}
          >
            <option value="unassigned">Unassigned</option>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <FormField
          id="startDate"
          label="Start date"
          type="date"
          value={form.startDate}
          onChange={handleChange}
        />
      </fieldset>
      {message && (
        <p
          role={message.ok ? "status" : "alert"}
          className={message.ok ? "hint" : "form-error"}
        >
          {message.text}
        </p>
      )}
      {!readOnly && (
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Saving…" : "Save changes"}
        </button>
      )}
    </form>
  );
}
