import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createLeaveRequest,
  getAllLeaveRequest,
  getLeaveForUser,
  setLeaveStatus,
} from "./leaveApi";

export const fetchMyLeave = createAsyncThunk("leave/fetchMine", (userId) =>
  getLeaveForUser(userId),
);

export const fetchAllLeave = createAsyncThunk("leave/fetchAll", () =>
  getAllLeaveRequest(),
);

export const submitLeave = createAsyncThunk(
  "leave/submit",
  ({ userId, request }) => createLeaveRequest(userId, request),
);

export const reviewLeave = createAsyncThunk(
  "leave/review",
  ({ id, status, reviewerId }) => setLeaveStatus(id, status, reviewerId),
);

const loading = (s) => {
  s.status = "loading";
  s.error = null;
};
const loaded = (s, { payload }) => {
  s.status = "succeeded";
  s.items = payload;
};
const failed = (s, { error }) => {
  s.status = "failed";
  s.error = error.message ?? "Something went wrong.";
};

const leaveSlice = createSlice({
  name: "leave",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyLeave.pending, loading)
      .addCase(fetchMyLeave.fulfilled, loaded)
      .addCase(fetchMyLeave.rejected, failed)
      .addCase(fetchAllLeave.pending, loading)
      .addCase(fetchAllLeave.fulfilled, loaded)
      .addCase(fetchAllLeave.rejected, failed)
      .addCase(submitLeave.fulfilled, (s, { payload }) => {
        s.items.push(payload);
      })
      .addCase(reviewLeave.fulfilled, (s, { payload }) => {
        const i = s.items.findIndex((r) => r.id === payload.id);
        if (i !== -1) s.items[i] = payload;
      })
      .addCase(reviewLeave.rejected, (s, { error }) => {
        s.error = error.message ?? "Could not review request.";
      });
  },
});

export default leaveSlice.reducer;
