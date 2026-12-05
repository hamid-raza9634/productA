import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use(function (config) {
  const token = localStorage.getItem("hamid_admin_token");
  if (token) config.headers.Authorization = "Bearer " + token;
  return config;
});

export function getErrorMessage(error) {
  return error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    "Something went wrong. Please try again.";
}

export default api;