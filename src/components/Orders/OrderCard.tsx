import { Order, OrderStatus } from "../../types/order";
import { formatCurrency, formatDate } from "../../utils/format";

const STATUS_STYLES: Record<OrderStatus, string> = {
  pending: "bg-gray-100 text-gray-700",
  confirmed: "bg-blue-100 text-blue-700",
  preparing: "bg-amber-100 text-amber-700",
  "out-for-delivery": "bg-purple-100 text-purple-700",
  completed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  preparing: "Preparing",
  "out-for-delivery": "Out for Delivery",
  completed: "Completed",
  cancelled: "Cancelled",
};

const OrderCard = ({ order }: { order: Order }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex flex-wrap justify-between items-start gap-2 mb-4 pb-4 border-b">
        <div>
          <p className="font-bold text-lg">Order #{order.id}</p>
          <p className="text-sm text-gray-500">
            Placed {formatDate(order.createdAt)}
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            STATUS_STYLES[order.status]
          }`}
        >
          {STATUS_LABELS[order.status]}
        </span>
      </div>

      <div className="space-y-3 mb-4">
        {order.items.map((item) => (
          <div key={item.cartItemId} className="flex items-center gap-3">
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              className="w-12 h-12 object-cover rounded-md"
            />
            <div className="flex-1 text-sm">
              <p className="font-medium">
                {item.name} × {item.quantity}
              </p>
              {(item.size || item.flavor) && (
                <p className="text-gray-500">
                  {[item.size, item.flavor].filter(Boolean).join(" • ")}
                </p>
              )}
            </div>
            <p className="text-sm font-semibold">
              {formatCurrency(item.price * item.quantity)}
            </p>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center text-sm border-t pt-4">
        <span className="text-gray-500 capitalize">
          {order.deliveryMethod} · {formatDate(order.deliveryDate)}
        </span>
        <span className="font-bold text-pink-600">
          {formatCurrency(order.total)}
        </span>
      </div>
    </div>
  );
};

export default OrderCard;
