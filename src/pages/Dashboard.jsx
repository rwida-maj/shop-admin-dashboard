
import {
  Package,
  ShoppingCart,
  Wallet,
  AlertTriangle,
} from "lucide-react";

import StatCard from "../components/StatCard";
import BarChart from "../components/BarChart";

export default function Dashboard({ products, orders }) {
  const totalProducts = products.length;
  const totalOrders = orders.length;

  const revenue = orders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.total, 0);

  const lowStock = products.filter(
    (product) => product.stock < 10
  ).length;

  const categories = [
    ...new Set(products.map((product) => product.category)),
  ];

  const categoryColors = [
    "#6366f1",
    "#818cf8",
    "#14b8a6",
    "#a855f7",
  ];

  const categoryData = categories.map(
    (category, index) => ({
      label: category,
      value: products.filter(
        (product) => product.category === category
      ).length,
      color: categoryColors[index % categoryColors.length],
    })
  );

  const statuses = [
    { label: "Delivered", color: "#16a34a" },
    { label: "Shipped", color: "#3b82f6" },
    { label: "Pending", color: "#eab308" },
    { label: "Cancelled", color: "#ef4444" },
  ];

  const statusData = statuses.map((status) => ({
    ...status,
    value: orders.filter(
      (order) => order.status === status.label
    ).length,
  }));

  const formattedRevenue = new Intl.NumberFormat(
    "en-US",
    {
      style: "currency",
      currency: "USD",
    }
  ).format(revenue);

  return (
    <div className="page">
      <div>
        <p
          style={{
            color: "#6366f1",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: 2,
            marginBottom: 8,
          }}
        >
          STORE OVERVIEW
        </p>

        <h1>Dashboard</h1>

        <p
          className="muted"
          style={{ marginTop: 8 }}
        >
          Monitor your store performance and inventory.
        </p>
      </div>

      <div className="stat-grid">
        <StatCard
          label="Total Products"
          value={totalProducts}
          icon={Package}
          color="#6366f1"
          description="Products in your catalog"
        />

        <StatCard
          label="Total Orders"
          value={totalOrders}
          icon={ShoppingCart}
          color="#0284c7"
          description="All customer orders"
        />

        <StatCard
          label="Total Revenue"
          value={formattedRevenue}
          icon={Wallet}
          color="#059669"
          description="Excluding cancelled orders"
        />

        <StatCard
          label="Low Stock"
          value={lowStock}
          icon={AlertTriangle}
          color="#dc2626"
          description="Products below 10 units"
        />
      </div>

      <div className="chart-grid">
        <BarChart
          title="Products by Category"
          data={categoryData}
        />

        <BarChart
          title="Orders by Status"
          data={statusData}
        />
      </div>
    </div>
  );
}
