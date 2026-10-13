import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import router from "./routes/index.jsx";
import { Provider } from "react-redux";
import { store } from "./app/store.js";

import "./index.css";
import { bootstrapSession } from "./features/auth/authSlice.js";
//import App from "./App.jsx";

store.dispatch(bootstrapSession());

createRoot(document.getElementById("root")).render(
  // this is where we set up rhte redux provider and router provider
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
