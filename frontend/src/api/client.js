import axios from "axios";
import { clearSession, getSession } from "./session";
import { handleMock } from "./mock/server";

// Each module is either live (Spring Boot) or mock. See .env.example.
const liveModules = (import.meta.env.VITE_LIVE_MODULES || "")
  .split(",")
  .map((name) => name.trim())
  .filter(Boolean);

const http = axios.create({ baseURL: "/api" });

http.interceptors.request.use((config) => {
  const token = getSession()?.token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Every error the pages see has the same shape: message + status.
export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export async function request(module, method, path, { body, params } = {}) {
  try {
    if (!liveModules.includes(module)) {
      return await handleMock(method, path, { body, params });
    }
    const response = await http.request({ method, url: path, data: body, params });
    return response.data;
  } catch (error) {
    const status = error.response?.status ?? error.status ?? 0;
    const message =
      error.response?.data?.message ??
      (status ? error.message : "Can't reach the server. Check that the backend is running.");
    // An expired token signs the user out. A wrong password (also 401) must not reload anything.
    if (status === 401 && getSession()) {
      clearSession();
      window.dispatchEvent(new Event("session-expired"));
    }
    throw new ApiError(status, message);
  }
}
