import { createSlice } from "@reduxjs/toolkit";
import { loginUser } from "./authThunks";

const savedToken = localStorage.getItem("token");
const savedRole = localStorage.getItem("role");
const savedUser = localStorage.getItem("user");

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: savedUser ? JSON.parse(savedUser) : null,
    token: savedToken || null,
    role: savedRole || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.clear();
      console.log("User logged out, state reset");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.role = action.payload.role;
        // console.log("Login successful, updating state:", {
        //   user: action.payload.user,
        //   token: action.payload.token,
        // });
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
        state.role = action.payload.role;
        // console.log("Login failed, setting error:", action.payload);
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
