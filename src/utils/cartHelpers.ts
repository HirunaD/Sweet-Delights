// utils/cartHelpers.ts
export const STORAGE_KEY = "sweet-delights-cart";

export const parsePrice = (price: string): number =>
  parseFloat(price.replace(/[^0-9.]/g, "")) || 0;