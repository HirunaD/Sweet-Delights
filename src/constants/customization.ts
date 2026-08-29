import { SizeOption, FlavorOption } from "../types/product";

export const CAKE_SIZES: SizeOption[] = [
  { label: '6" (serves 6-8)', priceModifier: 0 },
  { label: '8" (serves 10-12)', priceModifier: 10 },
  { label: '10" (serves 16-20)', priceModifier: 20 },
];

export const CAKE_FLAVORS: FlavorOption[] = [
  { label: "Original" },
  { label: "Vanilla" },
  { label: "Chocolate" },
  { label: "Strawberry" },
  { label: "Red Velvet" },
];

export const MAX_MESSAGE_LENGTH = 40;
