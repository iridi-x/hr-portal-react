// this is where we would import the 404 page when there is one
// import NotFoundPage from "../pages/NotFound/index.jsx";
//

import { createBrowserRouter, Navigate } from "react-router";
import RootLayout from "../layouts/RootLayout";
import HomePage from "../pages/HomePage/";
import NotFoundPage from "../pages/NotFoundPage";
import MyLeave from "../pages/MyLeave";
import LoginPage from "../pages/LoginPage/LoginPage";
import RequireAuth from "./guards/RequireAuth";
import ForbiddenPage from "../pages/ForbiddenPage/ForbiddenPage";
import SignUpPage from "../pages/SignUpPage";
import AuthLayout from "../layouts/AuthLayout/AuthLayout";
import RequireGuest from "./guards/RequireGuest";
import RequirePermission from "./guards/RequirePermission";
import ManageLeave from "../pages/ManageLeave";
import EmployeesPage from "../pages/Employees";
import EmployeeProfile from "../pages/EmployeeProfile";

const router = createBrowserRouter([
  {
    element: <RequireGuest />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "login", element: <LoginPage /> },
          { path: "signup", element: <SignUpPage /> },
        ],
      },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <RootLayout />,
        children: [
          { index: true, element: <Navigate to="/homepage" replace /> },
          { path: "/forbidden", element: <ForbiddenPage /> },
          {
            path: "/homepage",
            element: <HomePage />,
            children: [],
          },
          {
            element: <RequirePermission permission="leave:read" />,
            children: [{ path: "/myleave", element: <MyLeave /> }],
          },
          {
            element: <RequirePermission permission="leave:approve" />,
            children: [{ path: "/manageleave", element: <ManageLeave /> }],
          },
          {
            element: <RequirePermission permission="employees:view" />,
            children: [
              { path: "/employees", element: <EmployeesPage /> },
              { path: "/employees/:id", element: <EmployeeProfile /> },
            ],
          },
          { path: "*", element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);

export default router;
