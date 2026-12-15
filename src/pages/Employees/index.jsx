import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import {
  fetchEmployees,
  fullName,
} from "../../features/employees/employeeSlice";
import FormField from "../../components/FormField";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function EmployeesPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((s) => s.employees);
  const [query, setQuery] = useState("");

  // load on mount, and reload whenever this tab becomes visible again so
  // changes made elsewhere show up without a manual refresh
  useEffect(() => {
    const refresh = () => dispatch(fetchEmployees());
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };

    refresh();
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [dispatch]);

  const q = query.trim().toLowerCase();
  const visible = items.filter((e) =>
    [fullName(e), e.email, e.department, e.title].some((v) =>
      v?.toLowerCase().includes(q),
    ),
  );
  const pending = items.filter((e) => e.role === "unassigned");

  return (
    <main className="container stack">
      <h1>Employees</h1>
      {pending.length > 0 && (
        <section className="card stack">
          <h2>Pending accounts ({pending.length})</h2>
          <p className="hint">
            These users signed up and need a role before they can use the
            portal.
          </p>
          <ul>
            {pending.map((e) => (
              <li key={e.id}>
                <Link to={`/employees/${e.id}`}>{fullName(e)}</Link> —{" "}
                {e.email}
              </li>
            ))}
          </ul>
        </section>
      )}
      <FormField
        id="search"
        label="Search"
        type="search"
        placeholder="Name, email, department…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      {status === "loading" && items.length === 0 ? (
        <LoadingSpinner />
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Title</th>
                <th>Department</th>
                <th>Role</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((e) => (
                <tr key={e.id}>
                  <td>
                    <Link to={`/employees/${e.id}`}>{fullName(e)}</Link>
                  </td>
                  <td>{e.title || "—"}</td>
                  <td>{e.department || "—"}</td>
                  <td className="capitalize">{e.role}</td>
                  <td>{e.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
