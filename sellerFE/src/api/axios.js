import axios from "axios";
import { HTTP_ERROR_MESSAGES } from "./constants/httpErrors";

// ===== BASE URL LOCAL (SPRING BOOT) =====
const apiUrl =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_BASE_URL) ||
  "http://localhost:8080";

const api = axios.create({
  baseURL: apiUrl,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ===== Interceptor Request =====
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.data instanceof FormData && config.headers) {
      delete config.headers["Content-Type"];
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ===== Interceptor Response =====
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === "ECONNABORTED" || error.message?.includes("timeout")) {
      return Promise.reject(
        new Error("Yêu cầu mất quá nhiều thời gian, vui lòng thử lại sau.")
      );
    }

    if (error.request && !error.response) {
      return Promise.reject(
        new Error("Không nhận được phản hồi từ máy chủ.")
      );
    }

    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        error.customMessage = "Phiên đăng nhập đã hết hạn";
        return Promise.reject(error);
      }

      if (status === 403) {
        error.customMessage = "Không có quyền truy cập";
        return Promise.reject(error);
      }

      if (status === 400 && error.response.data?.errors) {
        return Promise.reject(error.response.data);
      }

      if (status === 409 && error.response.data?.message) {
        return Promise.reject(error.response.data);
      }

      let message =
        error.response.data?.message ||
        HTTP_ERROR_MESSAGES[status] ||
        `Lỗi HTTP status ${status}`;

      error.customMessage = message;
      return Promise.reject(error);
    }

    return Promise.reject(error);
  }
);

export default api;
