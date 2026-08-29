export interface CartItem {
  cartItemId: string; // unique per product + customization combo
  id: number; // product id
  name: string;
  price: number; // unit price incl. customization, in USD
  image: string;
  quantity: number;
  size?: string;
  flavor?: string;
  message?: string;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, "cartItemId" | "quantity">, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}
