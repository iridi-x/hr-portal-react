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

// delay function to mimic loading data or something else
async function delayedLoader() {
  await new Promise((resolve) => {
    setTimeout(resolve, 1200);
  });

  return null;
}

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
      // TODO:
      // 2. add RequrePermission for RBAC to routes
      { path: "forbidden", element: <ForbiddenPage /> },
      {
        element: <RootLayout />,
        children: [
          { index: true, element: <Navigate to="/homepage" replace /> },
          {
            path: "/homepage",
            element: <HomePage />,
            children: [],
          },
          { path: "/myleave", loader: delayedLoader, element: <MyLeave /> },
          { path: "*", element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);

export default router;
