import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import { getOrderById } from "../services/orderService";
import { Order } from "../types/order";
import { Skeleton } from "../components/Common/Skeleton";
import { formatCurrency, formatDate } from "../utils/format";

function OrderConfirmation() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getOrderById(id)
      .then(setOrder)
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="bg-pink-700 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 py-12 max-w-2xl">
        {loading ? (
          <div className="bg-white rounded-lg shadow-lg p-8 space-y-4">
            <Skeleton className="h-16 w-16 rounded-full mx-auto" />
            <Skeleton className="h-8 w-2/3 mx-auto" />
            <Skeleton className="h-24 w-full" />
          </div>
        ) : !order ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <h1 className="text-2xl font-bold mb-4">Order not found</h1>
            <Link
              to="/menu"
              className="inline-block bg-pink-600 text-white px-6 py-2 rounded-2xl hover:bg-pink-700 transition-colors"
            >
              Back to Menu
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
            <div className="text-center mb-8">
              <FiCheckCircle className="text-green-500 mx-auto mb-4" size={64} />
              <h1 className="text-2xl sm:text-3xl font-bold">
                Thank you for your order!
              </h1>
              <p className="text-gray-600 mt-2">
                A confirmation has been sent to{" "}
                <span className="font-medium">{order.customer.email}</span>.
              </p>
              <p className="mt-4 inline-block bg-pink-50 text-pink-700 font-semibold px-4 py-2 rounded-full">
                Order #{order.id}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm border-t border-b py-6 mb-6">
              <div>
                <p className="text-gray-500">
                  {order.deliveryMethod === "delivery" ? "Delivery to" : "Pickup by"}
                </p>
                <p className="font-medium">{order.customer.fullName}</p>
                {order.address && (
                  <p className="text-gray-600">
                    {order.address.street}, {order.address.city}{" "}
                    {order.address.postalCode}
                  </p>
                )}
              </div>
              <div className="sm:text-right">
                <p className="text-gray-500">Scheduled for</p>
                <p className="font-medium">{formatDate(order.deliveryDate)}</p>
                <p className="text-gray-600">{order.deliveryTime}</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              {order.items.map((item) => (
                <div key={item.cartItemId} className="flex justify-between text-sm">
                  <span>
                    {item.name} × {item.quantity}
                    {item.size && (
                      <span className="text-gray-500"> ({item.size})</span>
                    )}
                  </span>
                  <span className="font-medium">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-pink-600">{formatCurrency(order.total)}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Link
                to="/orders"
                className="flex-1 text-center bg-yellow-500 text-black py-3 rounded-2xl font-semibold hover:bg-yellow-600 transition-colors"
              >
                View My Orders
              </Link>
              <Link
                to="/menu"
                className="flex-1 text-center bg-gray-100 text-gray-800 py-3 rounded-2xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderConfirmation;
