import { apiRequest } from "./client";
import type { Product, ProductPage } from "../Types/Types";

export function getProducts(query: URLSearchParams): Promise<ProductPage> {
  return apiRequest<ProductPage>(`/api/products?${query.toString()}`);
}

export function getProductCategories(): Promise<{ items: string[] }> {
  return apiRequest<{ items: string[] }>("/api/products/categories");
}

export function getProductBySlug(slug: string): Promise<{ product: Product }> {
  return apiRequest<{ product: Product }>(`/api/products/${encodeURIComponent(slug)}`);
}
