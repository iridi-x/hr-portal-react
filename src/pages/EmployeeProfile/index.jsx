import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router";
import {
  fetchEmployees,
  fullName,
  saveEmployee,
  selectEmployeeById,
} from "../../features/employees/employeeSlice";
import useCan from "../../hooks/useCan";
import EmployeeForm from "../../components/EmployeeForm";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function EmployeeProfile() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const can = useCan();
  const { status, error } = useSelector((s) => s.employees);
  // URL params are strings, ids are numbers
  const employee = useSelector((s) => selectEmployeeById(s, Number(id)));

  useEffect(() => {
    if (status === "idle") dispatch(fetchEmployees());
  }, [status, dispatch]);

  if (status === "failed") {
    return (
      <main className="container">
        <p role="alert" className="form-error">
          {error}
        </p>
      </main>
    );
  }
  if (!employee) {
    return status === "succeeded" ? (
      <main className="container">
        <p>Employee not found.</p>
      </main>
    ) : (
      <LoadingSpinner />
    );
  }

  return (
    <main className="container stack">
      <Link to="/employees">← All employees</Link>
      <h1>{fullName(employee)}</h1>
      <EmployeeForm
        key={employee.id}
        employee={employee}
        readOnly={!can("employees:update")}
        onSave={(changes) =>
          dispatch(saveEmployee({ id: employee.id, changes })).unwrap()
        }
      />
    </main>
  );
}
