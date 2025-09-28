import axios from "axios";

const API_BASE = "http://localhost:3000/api/";

export const loginRequest = (data) => {
  return axios.post(`${API_BASE}/auth/login`, data);
};

export const getAuthStatus = () => {
  return axios.get(`${API_BASE}/auth`);
};
