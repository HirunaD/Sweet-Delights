import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getOrders } from "../services/orderService";
import { Order } from "../types/order";
import OrderCard from "../components/Orders/OrderCard";
import { OrderCardSkeleton } from "../components/Common/Skeleton";

function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrders()
      .then(setOrders)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-pink-700 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 py-12 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-white mb-8">
          My Orders
        </h1>

        {loading ? (
          <div className="space-y-6">
            <OrderCardSkeleton />
            <OrderCardSkeleton />
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center text-white py-16">
            <p className="text-2xl font-semibold mb-2">No orders yet</p>
            <p className="mb-8 text-pink-100">
              When you place an order, it will appear here.
            </p>
            <Link
              to="/menu"
              className="inline-block bg-yellow-500 text-black px-8 py-3 rounded-2xl font-semibold hover:bg-yellow-600 transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;
