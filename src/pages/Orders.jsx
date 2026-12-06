
import { useEffect, useState } from "react";
import {
  ShoppingCart, Clock, CheckCircle2,
  Truck, X, ChevronRight, UserRound,
  Package, SearchX
} from "lucide-react";

import StatCard from "../components/StatCard";

const statuses = [
  "Pending",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const money = (value) => `$${value.toFixed(2)}`;

function StatusBadge({ status }) {
  return (
    <span className={`badge badge-${status.toLowerCase()}`}>
      <span className="status-dot" />
      {status}
    </span>
  );
}

export default function Orders({ orders, updateOrderStatus }) {
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(null);
  const [notification, setNotification] = useState("");

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(""), 3000);
    return () => clearTimeout(timer);
  }, [notification]);

  const filteredOrders = orders.filter(
    (o) => filter === "All" || o.status === filter
  );

  const selected = orders.find(
    (o) => o.id === selectedId
  );

  const count = (status) =>
    orders.filter((o) => o.status === status).length;

  function changeStatus(id, status) {
    updateOrderStatus(id, status);
    setNotification(`Order #${id} updated to ${status}.`);
  }

  return (
    <div className="page page-enter">
      <div className="hero-header">
        <div>
          <span className="eyebrow">ORDER MANAGEMENT</span>
          <h1>Orders</h1>
          <p className="muted">
            Track customer orders and manage fulfillment.
          </p>
        </div>
        <div className="hero-icon">
          <ShoppingCart size={32} />
        </div>
      </div>

      <div className="stat-grid">
        <StatCard
          label="Total Orders"
          value={orders.length}
          icon={ShoppingCart}
          color="#6366f1"
          description="All customer orders"
        />
        <StatCard
          label="Pending"
          value={count("Pending")}
          icon={Clock}
          color="#d97706"
          description="Awaiting processing"
        />
        <StatCard
          label="Shipped"
          value={count("Shipped")}
          icon={Truck}
          color="#0284c7"
          description="On the way"
        />
        <StatCard
          label="Delivered"
          value={count("Delivered")}
          icon={CheckCircle2}
          color="#059669"
          description="Successfully completed"
        />
      </div>

      <div className="toolbar">
        {["All", ...statuses].map((status) => (
          <button
            key={status}
            className={`chip ${
              filter === status ? "active" : ""
            }`}
            onClick={() => {
              setFilter(status);
              setSelectedId(null);
            }}
          >
            {status}
            <span className="chip-count">
              {status === "All" ? orders.length : count(status)}
            </span>
          </button>
        ))}
      </div>

      <div className="split">
        <div className="table-container">
          {filteredOrders.length === 0 ? (
            <div className="empty-state">
              <SearchX size={42} />
              <h3>No orders found</h3>
              <p>No orders match this status.</p>
              <button
                className="primary-btn"
                onClick={() => setFilter("All")}
              >
                Show all orders
              </button>
            </div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((o) => (
                  <tr
                    key={o.id}
                    className={
                      selectedId === o.id ? "selected" : ""
                    }
                    onClick={() => setSelectedId(o.id)}
                  >
                    <td>
                      <strong className="order-id">#{o.id}</strong>
                    </td>
                    <td>
                      <div className="product-cell">
                        <div className="customer-avatar">
                          {o.customer
                            .split(" ")
                            .map((word) => word[0])
                            .slice(0, 2)
                            .join("")}
                        </div>
                        {o.customer}
                      </div>
                    </td>
                    <td>{o.date}</td>
                    <td><StatusBadge status={o.status} /></td>
                    <td><strong>{money(o.total)}</strong></td>
                    <td>
                      <button
                        className="icon-btn"
                        aria-label={`View order ${o.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedId(o.id);
                        }}
                      >
                        <ChevronRight size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {selected && (
          <aside className="details detail-enter">
            <div className="detail-header">
              <span className="eyebrow">ORDER DETAILS</span>
              <button
                className="icon-btn"
                aria-label="Close order details"
                onClick={() => setSelectedId(null)}
              >
                <X size={20} />
              </button>
            </div>

            <h2>Order #{selected.id}</h2>
            <StatusBadge status={selected.status} />

            <div className="customer-info">
              <UserRound size={22} />
              <div>
                <strong>{selected.customer}</strong>
                <p className="muted">{selected.date}</p>
              </div>
            </div>

            <h3>Order items</h3>

            {selected.items.map((item, index) => (
              <div className="order-item" key={index}>
                <Package size={20} />
                <div>
                  <strong>{item.name}</strong>
                  <small>
                    {item.qty} × {money(item.price)}
                  </small>
                </div>
                <strong>
                  {money(item.qty * item.price)}
                </strong>
              </div>
            ))}

            <div className="order-total">
              <span>Total amount</span>
              <strong>{money(selected.total)}</strong>
            </div>

            <label htmlFor="order-status">
              <strong>Update status</strong>
            </label>

            <select
              id="order-status"
              className="select"
              value={selected.status}
              onChange={(e) =>
                changeStatus(selected.id, e.target.value)
              }
            >
              {statuses.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>

            <button
              className="close-btn"
              onClick={() => setSelectedId(null)}
            >
              Close details
            </button>
          </aside>
        )}
      </div>

      {notification && (
        <div className="toast" role="status">
          <CheckCircle2 size={22} />
          <span>{notification}</span>
          <button
            className="icon-btn"
            aria-label="Dismiss notification"
            onClick={() => setNotification("")}
          >
            <X size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
