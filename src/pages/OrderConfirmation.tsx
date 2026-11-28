import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";
import { getOrderById } from "../services/cakeService";
import { CartItem } from "../types/cartTypes";
import { Skeleton } from "../components/Common/Skeleton";
import { formatDate } from "../utils/format";

interface ConfirmationOrder {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  delivery_type: string;
  delivery_address: string | null;
  delivery_date: string;
  delivery_slot: string;
  items: CartItem[];
  total_amount: number;
  notes: string | null;
}

const WHATSAPP_NUMBER = "+94713553250";

const formatLkr = (amount: number): string =>
  new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    maximumFractionDigits: 2,
  }).format(amount);

function OrderConfirmation() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const [order, setOrder] = useState<ConfirmationOrder | null>(
    location.state?.order ?? null
  );
  const [loading, setLoading] = useState(!order);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!id || order?.id === id) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    setLoading(true);

    getOrderById(id)
      .then((result) => {
        if (isMounted) setOrder(result);
      })
      .catch((error) => {
        console.error("Unable to load order confirmation:", error);
        if (isMounted) setLoadError(true);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id, order?.id]);

  const whatsappMessage = order
    ? [
        `Order ID: ${order.id}`,
        `Name: ${order.customer_name}`,
        "Items:",
        ...order.items.map((item) => `${item.name} × ${item.quantity}`),
        `Delivery date: ${order.delivery_date}`,
        `Total: ${formatLkr(order.total_amount)}`,
      ].join("\n")
    : "";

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
            <h1 className="text-2xl font-bold mb-4">
              {loadError ? "Unable to load order" : "Order not found"}
            </h1>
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
              <p className="mt-4 inline-block bg-pink-50 text-pink-700 font-semibold px-4 py-2 rounded-full">
                Order #{order.id}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm border-t border-b py-6 mb-6">
              <div>
                <p className="text-gray-500">
                  {order.delivery_type === "delivery" ? "Delivery to" : "Pickup by"}
                </p>
                <p className="font-medium">{order.customer_name}</p>
                {order.delivery_address && (
                  <p className="text-gray-600">{order.delivery_address}</p>
                )}
              </div>
              <div className="sm:text-right">
                <p className="text-gray-500">Scheduled for</p>
                <p className="font-medium">{formatDate(order.delivery_date)}</p>
                <p className="text-gray-600">{order.delivery_slot}</p>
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
                    {formatLkr(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-pink-600">
                {formatLkr(order.total_amount)}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  whatsappMessage
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 text-center bg-green-600 text-white py-3 rounded-2xl font-semibold hover:bg-green-700 transition-colors"
              >
                Confirm via WhatsApp
              </a>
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
