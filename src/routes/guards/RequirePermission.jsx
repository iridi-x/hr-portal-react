import { Navigate, Outlet } from "react-router";
import { useSelector } from "react-redux";

export default function RequirePermission({ permission, children }) {
  const permissions = useSelector((s) => s.auth.permissions);

  if (!permissions.includes(permission)) {
    return <Navigate to="/forbidden" replace />;
  }

  return children ?? <Outlet />;
}
