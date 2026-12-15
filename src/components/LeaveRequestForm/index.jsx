import { useState } from "react";
import FormField from "../FormField";

const EMPTY = { type: "vacation", startDate: "", endDate: "", reason: "" };

// onSubmit must return a promise that rejects on failure,
// so the form only clears after a successful save.
export default function LeaveRequestForm({ onSubmit }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(false);

  function handleChange(e) {
    setError(null);
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.endDate < form.startDate) {
      setError("End date can't be before the start date.");
      return;
    }
    setPending(true);
    try {
      await onSubmit(form);
      setForm(EMPTY);
    } catch (err) {
      setError(err.message ?? "Could not submit request.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Request leave</h2>
      <div className="field-group">
        <label htmlFor="type">Type</label>
        <select
          id="type"
          name="type"
          className="field"
          value={form.type}
          onChange={handleChange}
        >
          <option value="vacation">Vacation</option>
          <option value="sick">Sick</option>
          <option value="personal">Personal</option>
        </select>
      </div>
      <div className="row">
        <FormField
          id="startDate"
          label="Start date"
          type="date"
          value={form.startDate}
          onChange={handleChange}
          required
        />
        <FormField
          id="endDate"
          label="End date"
          type="date"
          min={form.startDate}
          value={form.endDate}
          onChange={handleChange}
          required
        />
      </div>
      <div className="field-group">
        <label htmlFor="reason">Reason (optional)</label>
        <textarea
          id="reason"
          name="reason"
          className="field"
          rows={3}
          value={form.reason}
          onChange={handleChange}
        />
      </div>
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? "Submitting…" : "Submit request"}
      </button>
    </form>
  );
}
