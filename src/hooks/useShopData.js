
import { useEffect, useState } from "react";

export default function useShopData() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        setLoading(true);
        setError(null);

        const [productsResponse, ordersResponse] =
          await Promise.all([
            fetch("/api/products.json", {
              signal: controller.signal,
            }),
            fetch("/api/orders.json", {
              signal: controller.signal,
            }),
          ]);

        if (!productsResponse.ok || !ordersResponse.ok) {
          throw new Error("Failed to load shop data.");
        }

        const [productsData, ordersData] =
          await Promise.all([
            productsResponse.json(),
            ordersResponse.json(),
          ]);

        setProducts(productsData);
        setOrders(ordersData);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => controller.abort();
  }, []);

  function updateOrderStatus(orderId, newStatus) {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  }

  return {
    products,
    orders,
    loading,
    error,
    updateOrderStatus,
  };
}
