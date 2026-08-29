import { Order } from "../types/order";

// Seed data for the Orders page. Replaced by real Supabase rows later.
export const mockOrders: Order[] = [
  {
    id: "SD-DEMO-1001",
    items: [
      {
        cartItemId: "1__8\" (serves 10-12)__chocolate__happy birthday",
        id: 1,
        name: "Chocolate Truffle",
        price: 30,
        image: "/assets/images/Menu/chocolate-truffle.jpg",
        quantity: 1,
        size: '8" (serves 10-12)',
        flavor: "Chocolate",
        message: "Happy Birthday",
      },
    ],
    customer: {
      fullName: "Nimal Perera",
      email: "nimal@example.com",
      phone: "+94 77 123 4567",
    },
    deliveryMethod: "delivery",
    address: {
      street: "45 Galle Road",
      city: "Colombo 03",
      postalCode: "00300",
    },
    deliveryDate: "2026-07-20",
    deliveryTime: "12:00 PM - 03:00 PM",
    subtotal: 30,
    deliveryFee: 5,
    total: 35,
    status: "completed",
    createdAt: "2026-07-18T09:24:00.000Z",
  },
  {
    id: "SD-DEMO-1002",
    items: [
      {
        cartItemId: "11__6\" (serves 6-8)__original__",
        id: 11,
        name: "Tiramisu",
        price: 28,
        image: "/assets/images/Menu/tiramisu-cake.jpg",
        quantity: 2,
        size: '6" (serves 6-8)',
        flavor: "Original",
      },
    ],
    customer: {
      fullName: "Nimal Perera",
      email: "nimal@example.com",
      phone: "+94 77 123 4567",
    },
    deliveryMethod: "pickup",
    deliveryDate: "2026-08-02",
    deliveryTime: "03:00 PM - 06:00 PM",
    subtotal: 56,
    deliveryFee: 0,
    total: 56,
    status: "preparing",
    createdAt: "2026-08-01T14:05:00.000Z",
  },
];
