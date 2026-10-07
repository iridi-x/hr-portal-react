// this is where we would import the 404 page when there is one
// import NotFoundPage from "../pages/NotFound/index.jsx";
//

import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import HomePage from "../pages/HomePage/";
import NotFoundPage from "../pages/NotFoundPage";
import MyLeave from "../pages/MyLeave";

// delay function to mimic loading data or something else
async function delayedLoader() {
  await new Promise((resolve) => {
    setTimeout(resolve, 1200);
  });

  return null;
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "dashboard",
        element: <HomePage />,
        children: [
          { index: true, loader: delayedLoader, element: <MyLeave /> },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export default router;
