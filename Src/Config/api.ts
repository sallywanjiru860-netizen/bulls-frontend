const configuredApiBase = import.meta.env.VITE_API_BASE_URL?.trim();
const apiBase = import.meta.env.DEV
  ? configuredApiBase?.startsWith("http://localhost:")
    ? configuredApiBase
    : "http://localhost:5000"
  : configuredApiBase ?? "";

export const API_BASE_URL = apiBase.replace(/\/+$/, "");
