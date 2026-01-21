export function formatPrice(amount: number, currency: string = '€'): string {
  return `${currency}${amount.toFixed(2)}`;
}

export function formatDiscount(percent: number): string {
  return `-${percent}%`;
}

export function formatCashback(percent: number): string {
  return `${percent.toFixed(1)}% cashback`;
}
