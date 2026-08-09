import React from "react";
import { FiTrash2 } from "react-icons/fi";
import { CartItem } from "../../types/cartTypes";
import { parsePrice } from "../../utils/cartHelpers";

interface CartRowProps {
  item: CartItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

const CartRow: React.FC<CartRowProps> = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  const subtotal = parsePrice(item.price) * item.quantity;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 bg-white rounded-lg shadow-lg p-4">
      <img
        src={item.image}
        alt={item.name}
        className="w-24 h-24 object-cover rounded-md"
      />
      <div className="flex-1 text-center sm:text-left">
        <h3 className="text-lg font-semibold">{item.name}</h3>
        <p className="text-pink-600 font-bold">{item.price}</p>
      </div>
      <div className="flex items-center gap-1">
        <button
          className="bg-yellow-500 text-black px-3 py-1 rounded-md hover:bg-yellow-600"
          onClick={onDecrease}
        >
          -
        </button>
        <span className="px-4 py-1 bg-gray-800 text-white rounded-md">
          {item.quantity}
        </span>
        <button
          className="bg-yellow-500 text-black px-3 py-1 rounded-md hover:bg-yellow-600"
          onClick={onIncrease}
        >
          +
        </button>
      </div>
      <p className="w-24 text-center font-bold text-pink-700">
        ${subtotal.toFixed(2)}
      </p>
      <button
        className="text-gray-500 hover:text-red-600"
        onClick={onRemove}
        aria-label={`Remove ${item.name} from cart`}
      >
        <FiTrash2 size={20} />
      </button>
    </div>
  );
};

export default CartRow;
