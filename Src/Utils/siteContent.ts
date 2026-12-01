import type { PaymentOptions, Storefront } from "../Types/Types";

export function personalizeSiteText(
  text: string,
  store: Storefront | undefined,
  paymentOptions: PaymentOptions | undefined,
): string {
  const paymentMethods = [
    paymentOptions?.mpesa ? "M-Pesa" : "",
    paymentOptions?.payOnDelivery ? "pay on delivery or pickup" : "",
  ].filter(Boolean).join(" and ") || "contact the shop to confirm available options";
  const freeDelivery = store?.freeDeliveryFromKes == null
    ? "No free-delivery threshold is currently listed."
    : `Orders of KSh ${store.freeDeliveryFromKes.toLocaleString("en-KE")} or more qualify for free delivery.`;
  const pickupStatus = store?.pickupEnabled
    ? "Pickup is currently available. Select it at checkout and wait for the shop to confirm collection details."
    : "Pickup is not currently enabled at checkout. Contact the shop to ask whether collection can be arranged.";

  return text
    .replaceAll("{storeName}", store?.name || "our boutique")
    .replaceAll("{paymentMethods}", paymentMethods)
    .replaceAll("{deliveryFee}", `KSh ${(store?.deliveryFeeKes ?? 0).toLocaleString("en-KE")}`)
    .replaceAll("{freeDeliveryStatus}", freeDelivery)
    .replaceAll("{pickupStatus}", pickupStatus);
}
