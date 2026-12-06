
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Loading from "./components/Loading";
import useShopData from "./hooks/useShopData";

export default function App() {
  const [page, setPage] = useState("dashboard");

  const {
    products,
    orders,
    loading,
    error,
    updateOrderStatus,
  } = useShopData();

  return (
    <div className="app">
      <Sidebar page={page} setPage={setPage} />

      <main className="main">
        {loading || error ? (
          <Loading error={error} />
        ) : (
          <div className="page">
            {page === "dashboard" && (
              <>
                <h1>Dashboard</h1>
                <p>Total Products: {products.length}</p>
                <p>Total Orders: {orders.length}</p>
              </>
            )}

            {page === "products" && (
              <>
                <h1>Products</h1>
                <p>{products.length} products loaded successfully.</p>
              </>
            )}

            {page === "orders" && (
              <>
                <h1>Orders</h1>
                <p>{orders.length} orders loaded successfully.</p>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
