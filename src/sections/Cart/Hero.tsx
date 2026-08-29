import { Link } from "react-router-dom";
import { useCart } from "../../context/useCart";
import CartRow from "../../components/Cart/CartRow";
import { DELIVERY_FEE } from "../../constants/Cart/cart.constants";
import { formatCurrency } from "../../utils/format";

const Hero = () => {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-20 text-center text-white">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-lg mb-8">
          Looks like you haven't added any sweet treats yet.
        </p>
        <Link
          to="/menu"
          className="inline-block bg-yellow-500 text-black px-8 py-3 rounded-2xl font-semibold hover:bg-yellow-600 transition-colors"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  const total = totalPrice + DELIVERY_FEE;

  return (
    <div className="container mx-auto px-4 sm:px-6 py-12 text-white">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-center">Your Cart</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 flex flex-col gap-4">
          {items.map((item) => (
            <CartRow
              key={item.cartItemId}
              item={item}
              onIncrease={() =>
                updateQuantity(item.cartItemId, item.quantity + 1)
              }
              onDecrease={() =>
                updateQuantity(item.cartItemId, item.quantity - 1)
              }
              onRemove={() => removeFromCart(item.cartItemId)}
            />
          ))}
        </div>

        <div className="w-full lg:w-80 bg-white text-black rounded-lg shadow-lg p-6 h-fit lg:sticky lg:top-28">
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>{formatCurrency(totalPrice)}</span>
          </div>
          <div className="flex justify-between mb-4">
            <span>Delivery</span>
            <span>{formatCurrency(DELIVERY_FEE)}</span>
          </div>
          <div className="flex justify-between text-xl font-bold border-t pt-4 mb-6">
            <span>Total</span>
            <span className="text-pink-600">{formatCurrency(total)}</span>
          </div>
          <Link
            to="/checkout"
            className="block text-center w-full bg-yellow-500 text-black py-3 rounded-2xl font-semibold hover:bg-yellow-600 transition-colors"
          >
            Proceed to Checkout
          </Link>
          <Link
            to="/menu"
            className="block text-center mt-4 text-pink-600 hover:underline"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
