export interface Product {
  id: number;
  name: string;
  price: number; // base price in USD
  image: string;
  category: string;
  description: string;
  isSpecial: boolean;
}

export interface SizeOption {
  label: string;
  priceModifier: number; // added to base price
}

export interface FlavorOption {
  label: string;
}

export type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";
