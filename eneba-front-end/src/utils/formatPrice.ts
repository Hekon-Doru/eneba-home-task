export function formatPrice(amount: number, currency: string = '€'): string {
  return `${currency}${amount.toFixed(2)}`;
}

export function formatDiscount(percent: number): string {
  return `-${percent}%`;
}

export function calculateCashbackAmount(finalPrice: number, percent: number): number {
  return Math.max(0, finalPrice * (percent / 100));
}

export function formatCashbackAmount(finalPrice: number, percent: number, currency: string = '€'): string {
  return `${currency}${calculateCashbackAmount(finalPrice, percent).toFixed(2)}`;
}
