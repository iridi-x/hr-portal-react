// src/routes/gurards/RequireAuth.jsx
// PATHLESS LAYOUT ROUTE

import { Navigate, Outlet, useLocation } from "react-router";
import { useSelector } from "react-redux";

export default function RequireAuth() {
  const status = useSelector((s) => s.auth.status);
  const location = useLocation();

  if (status === "loading") return <p>checking your session...</p>;
  if (status !== "authenticated") {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (status === "authenticated") {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
