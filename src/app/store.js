import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice.js";
// import reducers below
// import any loggers if used
//
import loggerMiddleware from "../middleware/loggerMiddleware.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});
