// utils/cartHelpers.ts
import { CartItem } from "../types/cartTypes";

export const STORAGE_KEY = "sweet-delights-cart";

// Builds a stable id so the same product with identical customization
// stacks into one cart line, while different configs stay separate.
export const buildCartItemId = (
  item: Pick<CartItem, "id" | "size" | "flavor" | "message">
): string =>
  [item.id, item.size ?? "", item.flavor ?? "", item.message ?? ""]
    .join("__")
    .toLowerCase();
