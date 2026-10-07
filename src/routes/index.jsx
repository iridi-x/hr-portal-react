// this is where we would import the 404 page when there is one
// import NotFoundPage from "../pages/NotFound/index.jsx";
//

import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import HomePage from "../pages/HomePage";

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [{ index: true, element: <HomePage /> }],
  },
]);

export default router;
