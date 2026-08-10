export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatRating(rating: number) {
  return rating.toFixed(1);
}

export function formatReviewCount(count: number) {
  return new Intl.NumberFormat("en-US").format(count);
}
