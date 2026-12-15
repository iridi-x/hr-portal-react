// src/routes/gurards/RequireAuth.jsx
// PATHLESS LAYOUT ROUTE

import { Navigate, Outlet, useLocation } from "react-router";
import { useSelector } from "react-redux";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function RequireAuth() {
  const status = useSelector((s) => s.auth.status);
  const location = useLocation();

  if (status === "loading") return <LoadingSpinner label="Checking your session…" />;
  if (status !== "authenticated") {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
