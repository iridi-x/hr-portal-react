const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, permissions: [], status: "loading" },
  reducers: {
    sessionLoaded: (s, { payload }) => {
      s.user = payload.user;
      s.permission = payload.permissions;
      s.status = "authenticated";
    },
    sessionCleared: (s) => {
      s.user = null;
      s.permissions = [];
      s.status = "unathenticated";
    },
  },
});
