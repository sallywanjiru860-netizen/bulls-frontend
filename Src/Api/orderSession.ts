export function getOrderToken(orderNumber: string): string | null {
  return window.sessionStorage.getItem(`boutique.order.${orderNumber}`);
}

export function setOrderToken(orderNumber: string, token: string): void {
  window.sessionStorage.setItem(`boutique.order.${orderNumber}`, token);
}
