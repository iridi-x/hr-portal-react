import { createSlice } from "@reduxjs/toolkit";
import { getSession, login, logout } from "./authApi";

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

export function loginUser(email, password) {
  return async (dispach) => {
    const { user, permissions } = await login(email, password);
    dispach(sessionLoaded({ user, permissions }));
  };
}

export function logoutUser() {
  return async (dispach) => {
    await logout();
    dispach(sessionCleared());
  };
}

export const { sessionLoaded, sessionCleared } = authSlice.actions;
export default authSlice.reducer;
