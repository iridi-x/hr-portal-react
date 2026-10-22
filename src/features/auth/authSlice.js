import { createSlice } from "@reduxjs/toolkit";
import { getSession } from "./authApi";

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, permissions: [], status: "loading" },
  reducers: {
    sessionLoaded: (s, { payload }) => {
      s.user = payload.user;
      s.permissions = payload.permissions;
      s.status = "authenticated";
    },
    sessionCleared: (s) => {
      s.user = null;
      s.permissions = [];
      s.status = "unauthenticated";
    },
  },
});

export function bootstrapSession() {
  return async (dispach) => {
    try {
      const { user, permissions } = await getSession();
      dispach(sessionLoaded({ user, permissions }));
    } catch {
      dispach(sessionCleared());
    }
  };
}

export const { sessionLoaded, sessionCleared } = authSlice.actions;
export default authSlice.reducer;
