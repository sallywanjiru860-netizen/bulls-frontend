import { apiRequest } from "./client";
import type { StorefrontResponse } from "../Types/Types";
import { API_BASE_URL } from "../Config/api";

export function getStorefront(): Promise<StorefrontResponse> {
  return apiRequest<StorefrontResponse>("/api/storefront");
}

export function resolveMediaUrl(value: string): string {
  return value.startsWith("/api/media/") ? `${API_BASE_URL}${value}` : value;
}
