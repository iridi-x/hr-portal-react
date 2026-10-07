import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import router from "./routes/index.jsx";

import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  // this is where we set up rhte redux provider and router provider
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
