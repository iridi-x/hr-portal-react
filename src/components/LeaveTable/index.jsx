import StatusBadge from "../StatusBadge";
import { fullName } from "../../features/employees/employeeSlice";

// employeesById -> adds an Employee column
// renderActions -> adds an actions column (approve / reject)
export default function LeaveTable({ requests, employeesById, renderActions }) {
  if (requests.length === 0) return <p className="hint">No leave requests.</p>;

  const sorted = [...requests].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );

  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            {employeesById && <th>Employee</th>}
            <th>Type</th>
            <th>Dates</th>
            <th>Reason</th>
            <th>Status</th>
            {renderActions && (
              <th>
                <span className="visually-hidden">Actions</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {sorted.map((r) => (
            <tr key={r.id}>
              {employeesById && <td>{fullName(employeesById[r.userId])}</td>}
              <td className="capitalize">{r.type}</td>
              <td>
                {r.startDate === r.endDate
                  ? r.startDate
                  : `${r.startDate} → ${r.endDate}`}
              </td>
              <td>{r.reason || "—"}</td>
              <td>
                <StatusBadge status={r.status} />
              </td>
              {renderActions && <td>{renderActions(r)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
