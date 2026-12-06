
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ShoppingBag,
  ChevronRight,
  UserRound,
} from "lucide-react";

export default function Sidebar({ page, setPage }) {
  const pages = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "orders", label: "Orders", icon: ShoppingCart },
  ];

  return (
    <aside className="sidebar">
      <div className="brand-block">
        <div className="brand-logo">
          <ShoppingBag size={24} />
        </div>
        <div>
          <h2>Shop Admin</h2>
          <small>Commerce workspace</small>
        </div>
      </div>

      <span className="sidebar-label">WORKSPACE</span>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {pages.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              className={`nav-btn ${
                page === item.id ? "active" : ""
              }`}
              onClick={() => setPage(item.id)}
              aria-current={
                page === item.id ? "page" : undefined
              }
            >
              <Icon size={20} strokeWidth={1.8} />
              <span>{item.label}</span>
              {page === item.id && (
                <ChevronRight size={15} className="nav-arrow" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="online-label">
          <span className="online-dot" />
          Store management
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">
            <UserRound size={22} />
          </div>
          <div>
            <strong>Administrator</strong>
            <small>Store manager</small>
          </div>
        </div>
      </div>
    </aside>
  );
}
