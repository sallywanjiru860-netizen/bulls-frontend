import { apiRequest } from "./client";
import type {
  CreateOrderPayload,
  CreatedOrderResponse,
  CustomerOrder,
  MpesaPromptResponse,
  WhatsAppOrderPayload,
  WhatsAppOrderResponse,
} from "../Types/Types";

export function createOrder(payload: CreateOrderPayload): Promise<CreatedOrderResponse> {
  return apiRequest<CreatedOrderResponse>("/api/orders", {
    method: "POST",
    body: payload,
  });
}

export function createWhatsAppOrder(
  payload: WhatsAppOrderPayload,
): Promise<WhatsAppOrderResponse> {
  return apiRequest<WhatsAppOrderResponse>("/api/orders/whatsapp", {
    method: "POST",
    body: payload,
  });
}

export function requestMpesaPayment(
  orderNumber: string,
  orderAccessToken: string,
  phone: string,
): Promise<MpesaPromptResponse> {
  return apiRequest<MpesaPromptResponse>(
    `/api/orders/${encodeURIComponent(orderNumber)}/payments/mpesa`,
    {
      method: "POST",
      headers: { "x-order-access-token": orderAccessToken },
      body: { phone },
    },
  );
}

export function getCustomerOrder(
  orderNumber: string,
  orderAccessToken: string,
): Promise<{ order: CustomerOrder }> {
  return apiRequest<{ order: CustomerOrder }>(
    `/api/orders/${encodeURIComponent(orderNumber)}`,
    { headers: { "x-order-access-token": orderAccessToken } },
  );
}
