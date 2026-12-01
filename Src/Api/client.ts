import { API_BASE_URL } from "../Config/api";

export class ApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

interface ApiOptions {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string;
  headers?: Record<string, string>;
}

export async function apiRequest<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const headers: Record<string, string> = { ...options.headers };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.token) headers.Authorization = `Bearer ${options.token}`;

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: options.method ?? "GET",
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    });
  } catch {
    throw new ApiError(
      "Could not reach the shop service. Check that the backend is running and try again.",
      0,
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    if (response.ok) {
      throw new ApiError(
        "The shop service returned an invalid response. Set VITE_API_BASE_URL to your Render backend's public origin in the frontend host, then rebuild and redeploy.",
        response.status,
      );
    }
    payload = null;
  }
  if (!response.ok) {
    const errorPayload =
      payload && typeof payload === "object" && "error" in payload
        ? (payload as { error?: { message?: string; code?: string } }).error
        : undefined;
    throw new ApiError(
      errorPayload?.message ?? `Request failed with status ${response.status}.`,
      response.status,
      errorPayload?.code,
    );
  }
  if (payload === null) {
    throw new ApiError(
      "The shop service returned an empty response. Verify that VITE_API_BASE_URL points to your Render backend.",
      response.status,
    );
  }
  return payload as T;
}
