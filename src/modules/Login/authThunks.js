import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginRequest } from "./authService";
import { message } from "antd";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await loginRequest(credentials);
      console.log("Login API response:", res);
      const { token, user } = res.data.data;
      console.log("Extracted token and user:", { token, user });

      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("user", JSON.stringify(user));

      message.success("Đăng nhập thành công!");
      return { token, user, role: user.role };
    } catch (err) {
      message.error(err.response?.data?.message || "Đăng nhập thất bại!");
      return rejectWithValue(err.response?.data?.message);
    }
  }
);
