import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function RequireGuest() {
  const authStatus = useSelector((s) => s.auth.status);
  const location = useLocation();

  if (authStatus === "loading") return <LoadingSpinner />;
  if (authStatus === "authenticated") {
    const from = location.state?.from?.pathname ?? "/homepage";
    return <Navigate to={from} replace />;
  }

  return <Outlet />;
}
