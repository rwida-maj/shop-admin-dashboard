
import { useState } from "react";
import { Sun, Moon, ShoppingBag } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Loading from "./components/Loading";
import useShopData from "./hooks/useShopData";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Orders from "./pages/Orders";



export default function App() {
  const [page, setPage] = useState("dashboard");
  const [dark, setDark] = useState(false);

  const {
    products,
    orders,
    loading,
    error,
    updateOrderStatus,
  } = useShopData();

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      <Sidebar page={page} setPage={setPage} />

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">
            <ShoppingBag size={17} />
            <span>Workspace</span>
            <span>/</span>
            <strong>{page}</strong>
          </div>

          <button
            className="theme-btn"
            onClick={() => setDark(!dark)}
            aria-label="Toggle color theme"
            title="Toggle color theme"
          >
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </header>

        {loading || error ? (
          <Loading error={error} />
        ) : (
          <>
            {page === "dashboard" && (
              <Dashboard products={products} orders={orders} />
            )}

            {page === "products" && (
              <Products products={products} />
            )}

            {page === "orders" && (
              <Orders
                orders={orders}
                updateOrderStatus={updateOrderStatus}
              />
            )}
          </>
        )}

        <footer className="main-footer">
          Shop Admin · Commerce Management
        </footer>
      </main>
    </div>
  );
}
