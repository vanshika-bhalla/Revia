
import axios from "axios";

export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

let getAccessToken = null;

export function setAccessTokenGetter(getter) {
  getAccessToken = getter;
}

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(async (config) => {
  if (getAccessToken) {
    const token = await getAccessToken();

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

export function errorMessage(
  error,
  fallback = "Something went wrong"
) {
  return error?.response?.data?.message || fallback;
}

export default api;
