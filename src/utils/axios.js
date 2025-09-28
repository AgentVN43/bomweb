import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "",
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: interceptors
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Request interceptor
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor - tự động lấy data
axiosInstance.interceptors.response.use(
  (response) => {
    // Nếu response có cấu trúc { success: true, data: ... }
    if (response.data && response.data.success) {
      return response.data.data;
    }
    // Nếu response là dữ liệu trực tiếp
    return response.data;
  },
  (error) => {
    // Xử lý lỗi
    if (error.response) {
      // Server trả về lỗi
      return Promise.reject(error.response.data);
    } else if (error.request) {
      // Request được gửi nhưng không nhận được response
      return Promise.reject({
        message: "Network error - No response received",
      });
    } else {
      // Lỗi khác
      return Promise.reject({
        message: error.message || "An error occurred",
      });
    }
  }
);

export default axiosInstance;
