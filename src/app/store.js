import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice.js";
import employeesReducer from "../features/employees/employeeSlice.js";
import leaveReducer from "../features/leave/leaveSlice.js";
// import any loggers if used
//
import loggerMiddleware from "../middleware/loggerMiddleware.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    employees: employeesReducer,
    leave: leaveReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});
