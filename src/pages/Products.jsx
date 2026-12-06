
import { useState } from "react";
import {
  Search, Package, Layers, AlertTriangle,
  Star, X, Cpu, Shirt, House, Sparkles,
  ChevronRight, SearchX
} from "lucide-react";

import StatCard from "../components/StatCard";

const categoryIcons = {
  Electronics: Cpu,
  Clothing: Shirt,
  Home: House,
  Beauty: Sparkles,
};

export default function Products({ products }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedId, setSelectedId] = useState(null);

  const categories = [
    "All",
    ...new Set(products.map((p) => p.category)),
  ];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      category === "All" || p.category === category;

    return matchesSearch && matchesCategory;
  });

  const selected = filteredProducts.find(
    (p) => p.id === selectedId
  );

  const totalStock = products.reduce(
    (sum, p) => sum + p.stock, 0
  );

  const lowStock = products.filter(
    (p) => p.stock < 10
  ).length;

  return (
    <div className="page page-enter">
      <div className="hero-header">
        <div>
          <span className="eyebrow">INVENTORY MANAGEMENT</span>
          <h1>Products</h1>
          <p className="muted">
            Manage and monitor your product catalog.
          </p>
        </div>
        <div className="hero-icon">
          <Package size={32} />
        </div>
      </div>

      <div className="stat-grid three-columns">
        <StatCard
          label="Total Products"
          value={products.length}
          icon={Package}
          color="#6366f1"
          description="Products in your catalog"
        />
        <StatCard
          label="Inventory Units"
          value={totalStock}
          icon={Layers}
          color="#0891b2"
          description="Available stock units"
        />
        <StatCard
          label="Low Stock"
          value={lowStock}
          icon={AlertTriangle}
          color="#dc2626"
          description="Products below 10 units"
        />
      </div>

      <div className="toolbar">
        <div className="search-wrapper">
          <Search size={18} />
          <input
            className="input"
            placeholder="Search products..."
            aria-label="Search products"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedId(null);
            }}
          />
        </div>

        <select
          className="select"
          aria-label="Filter by category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setSelectedId(null);
          }}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === "All" ? "All categories" : c}
            </option>
          ))}
        </select>

        <span className="result-count">
          {filteredProducts.length} products
        </span>
      </div>

      <div className="split">
        <div className="table-container">
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <SearchX size={42} />
              <h3>No products found</h3>
              <p>Try another search or category.</p>
              <button
                className="primary-btn"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Rating</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((p) => {
                  const Icon =
                    categoryIcons[p.category] || Package;

                  return (
                    <tr
                      key={p.id}
                      className={
                        selectedId === p.id ? "selected" : ""
                      }
                      onClick={() => setSelectedId(p.id)}
                    >
                      <td>
                        <div className="product-cell">
                          <div className="product-icon">
                            <Icon size={22} />
                          </div>
                          <div>
                            <strong>{p.name}</strong>
                            <small>SKU-{String(p.id).padStart(3, "0")}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge">{p.category}</span>
                      </td>
                      <td>${p.price.toFixed(2)}</td>
                      <td>
                        <span className={`badge ${
                          p.stock < 10 ? "badge-low" : "badge-instock"
                        }`}>
                          {p.stock} units
                        </span>
                      </td>
                      <td>
                        <span className="rating">
                          <Star size={14} fill="#f59e0b" />
                          {p.rating}
                        </span>
                      </td>
                      <td>
                        <button
                          className="icon-btn"
                          aria-label={`View ${p.name}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedId(p.id);
                          }}
                        >
                          <ChevronRight size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {selected && (
          <aside className="details detail-enter">
            <div className="detail-header">
              <span className="eyebrow">PRODUCT DETAILS</span>
              <button
                className="icon-btn"
                aria-label="Close product details"
                onClick={() => setSelectedId(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="detail-cover">
              <Package size={58} strokeWidth={1.3} />
            </div>

            <h2>{selected.name}</h2>
            <span className="badge">{selected.category}</span>

            <p className="muted">{selected.description}</p>

            <div className="detail-line">
              <span>Price</span>
              <strong>${selected.price.toFixed(2)}</strong>
            </div>

            <div className="detail-line">
              <span>Stock</span>
              <strong>{selected.stock} units</strong>
            </div>

            <div className="detail-line">
              <span>Rating</span>
              <strong>{selected.rating} / 5</strong>
            </div>

            <span className={`badge ${
              selected.stock < 10 ? "badge-low" : "badge-instock"
            }`}>
              {selected.stock < 10 ? "Low stock" : "In stock"}
            </span>

            <button
              className="close-btn"
              onClick={() => setSelectedId(null)}
            >
              Close details
            </button>
          </aside>
        )}
      </div>
    </div>
  );
}
