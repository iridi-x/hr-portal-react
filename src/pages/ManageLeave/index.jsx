import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllLeave, reviewLeave } from "../../features/leave/leaveSlice";
import { fetchEmployees } from "../../features/employees/employeeSlice";
import LeaveTable from "../../components/LeaveTable";
import LoadingSpinner from "../../components/LoadingSpinner";

const FILTERS = ["pending", "approved", "rejected", "all"];

export default function ManageLeave() {
  const dispatch = useDispatch();
  const me = useSelector((s) => s.auth.user);
  const { items, status, error } = useSelector((s) => s.leave);
  const employees = useSelector((s) => s.employees.items);
  const [filter, setFilter] = useState("pending");
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    dispatch(fetchAllLeave());
    dispatch(fetchEmployees());
  }, [dispatch]);

  const employeesById = Object.fromEntries(employees.map((e) => [e.id, e]));
  const visible =
    filter === "all" ? items : items.filter((r) => r.status === filter);

  async function review(id, decision) {
    setBusyId(id);
    await dispatch(reviewLeave({ id, status: decision, reviewerId: me.id }));
    setBusyId(null);
  }

  return (
    <main className="container stack">
      <h1>Manage leave</h1>
      <div className="row" role="group" aria-label="Filter by status">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={`btn capitalize ${filter === f ? "btn-primary" : ""}`}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      {status === "loading" ? (
        <LoadingSpinner />
      ) : (
        <LeaveTable
          requests={visible}
          employeesById={employeesById}
          renderActions={(r) =>
            // no approving your own leave
            r.status === "pending" && r.userId !== me.id ? (
              <div className="row">
                <button
                  type="button"
                  className="btn"
                  disabled={busyId === r.id}
                  onClick={() => review(r.id, "approved")}
                >
                  Approve
                </button>
                <button
                  type="button"
                  className="btn"
                  disabled={busyId === r.id}
                  onClick={() => review(r.id, "rejected")}
                >
                  Reject
                </button>
              </div>
            ) : null
          }
        />
      )}
    </main>
  );
}
