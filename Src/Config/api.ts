const configuredApiBase = import.meta.env.VITE_API_BASE_URL?.trim();
const apiBase = import.meta.env.DEV ? "" : configuredApiBase ?? "";

export const API_BASE_URL = apiBase.replace(/\/+$/, "");
