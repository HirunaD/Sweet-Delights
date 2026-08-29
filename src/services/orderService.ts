import { NewOrder, Order } from "../types/order";
import { mockOrders } from "../data/mockOrders";

// In-memory + localStorage store standing in for Supabase.
// SUPABASE: replace with supabase.from("orders").insert(...) / .select(...).
const STORAGE_KEY = "sweet-delights-orders";
const LATENCY = 500;

const delay = <T>(data: T): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(data), LATENCY));

const loadOrders = (): Order[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return JSON.parse(stored);
  // Seed with mock history the first time.
  localStorage.setItem(STORAGE_KEY, JSON.stringify(mockOrders));
  return mockOrders;
};

const saveOrders = (orders: Order[]) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));

const generateOrderId = (): string =>
  "SD-" + Date.now().toString(36).toUpperCase() + Math.floor(Math.random() * 100);

export const createOrder = (payload: NewOrder): Promise<Order> => {
  const order: Order = {
    ...payload,
    id: generateOrderId(),
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };
  const orders = loadOrders();
  saveOrders([order, ...orders]);
  return delay(order);
};

export const getOrders = (): Promise<Order[]> =>
  delay(
    loadOrders().sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  );

export const getOrderById = (id: string): Promise<Order | null> =>
  delay(loadOrders().find((o) => o.id === id) ?? null);
