import { Product, SortOption } from "../types/product";
import { cakes } from "../constants/Home/cakeTypes";

// Simulates network latency so loading states are exercised.
// SUPABASE: replace the bodies below with supabase.from("products").select(...).
const LATENCY = 400;
const delay = <T>(data: T): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(data), LATENCY));

export interface ProductQuery {
  search?: string;
  category?: string;
  sort?: SortOption;
}

const sortProducts = (list: Product[], sort: SortOption): Product[] => {
  const copy = [...list];
  switch (sort) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "name-asc":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "featured":
    default:
      return copy.sort((a, b) => Number(b.isSpecial) - Number(a.isSpecial));
  }
};

export const getProducts = (query: ProductQuery = {}): Promise<Product[]> => {
  const { search = "", category = "All", sort = "featured" } = query;
  let result = cakes;

  if (category && category !== "All") {
    result = result.filter((p) => p.category === category);
  }
  if (search.trim()) {
    const term = search.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
  }

  return delay(sortProducts(result, sort));
};

export const getProductById = (id: number): Promise<Product | null> =>
  delay(cakes.find((p) => p.id === id) ?? null);

export const getCategories = (): Promise<string[]> =>
  delay(["All", ...new Set(cakes.map((c) => c.category))]);

export const getFeaturedProducts = (): Promise<Product[]> =>
  delay(cakes.filter((c) => c.isSpecial));
