import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getEmployees, updateEmployee } from "./employeesApi";

export const fetchEmployees = createAsyncThunk("employees/fetchAll", () =>
  getEmployees(),
);

export const saveEmployee = createAsyncThunk(
  "employees/save",
  ({ id, changes }) => updateEmployee(id, changes),
);

const employeeSlice = createSlice({
  name: "employees",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (s) => {
        s.status = "loading";
        s.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (s, { payload }) => {
        s.status = "succeeded";
        s.items = payload;
      })
      .addCase(fetchEmployees.rejected, (s, { error }) => {
        s.status = "failed";
        s.error = error.message ?? "Could not load employees.";
      })
      .addCase(saveEmployee.fulfilled, (s, { payload }) => {
        const i = s.items.findIndex((e) => e.id === payload.id);
        if (i !== -1) s.items[i] = payload;
      });
  },
});

export const selectEmployeeById = (s, id) =>
  s.employees.items.find((e) => e.id === id);

export const fullName = (e) =>
  e ? `${e.first_name} ${e.last_name}` : "Unknown";

export default employeeSlice.reducer;
