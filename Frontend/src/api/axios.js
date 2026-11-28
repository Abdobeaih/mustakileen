import axios from "axios";

// Same key AuthContext uses to persist the session in sessionStorage.
const SESSION_KEY = "mustakleen_session";

function getToken() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw)?.token || null : null;
  } catch (_) {
    return null;
  }
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://mustakilen-api.vercel.app/api",
  timeout: 4000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Attach the logged-in user's token to every request (unless the caller set its own).
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
