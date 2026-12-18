// Axios is loaded on demand so it stays out of the initial bundle.
// Every call site already awaits these methods, so the behaviour is unchanged.

const SESSION_KEY = "mustakleen_session";

function getToken() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw)?.token || null : null;
  } catch (_) {
    return null;
  }
}

let clientPromise = null;

function getClient() {
  if (!clientPromise) {
    clientPromise = import("axios").then(({ default: axios }) => {
      const client = axios.create({
        baseURL: import.meta.env.VITE_API_BASE_URL || "https://mustakilen-api.vercel.app/api",
        timeout: 4000,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      client.interceptors.request.use((config) => {
        const token = getToken();
        if (token && !config.headers.Authorization) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      });

      return client;
    });
  }
  return clientPromise;
}

const api = {
  get: (...args) => getClient().then((c) => c.get(...args)),
  post: (...args) => getClient().then((c) => c.post(...args)),
  put: (...args) => getClient().then((c) => c.put(...args)),
  patch: (...args) => getClient().then((c) => c.patch(...args)),
  delete: (...args) => getClient().then((c) => c.delete(...args)),
};

export default api;
