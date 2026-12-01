export function formatKes(value: number): string {
  return `KSh ${new Intl.NumberFormat("en-KE").format(value)}`;
}
