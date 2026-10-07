import { configureStore } from "@reduxjs/toolkit";
// import reducers below
// import any loggers if used
//
import loggerMiddleware from "../middleware/loggerMiddleware.js";


export const store = configureStore({
	reducer: {
		...
	},

	middleware: (getDefaultMiddleware) => 
		getDefaultMiddleware().concat(loggerMiddleware),
});
