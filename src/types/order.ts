import { CartItem } from "./cartTypes";

export type DeliveryMethod = "delivery" | "pickup";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "out-for-delivery"
  | "completed"
  | "cancelled";

export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
}

export interface DeliveryAddress {
  street: string;
  city: string;
  postalCode: string;
  notes?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: CustomerInfo;
  deliveryMethod: DeliveryMethod;
  address?: DeliveryAddress;
  deliveryDate: string; // ISO date (yyyy-mm-dd)
  deliveryTime: string; // time slot label
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string; // ISO datetime
}

// Payload used to create an order (id/status/createdAt assigned by the service)
export type NewOrder = Omit<Order, "id" | "status" | "createdAt">;
