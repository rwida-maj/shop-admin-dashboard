
export default function Sidebar({ page, setPage }) {
  const pages = [
    { id: "dashboard", label: "Dashboard", icon: "▦" },
    { id: "products", label: "Products", icon: "◇" },
    { id: "orders", label: "Orders", icon: "▤" },
  ];

  return (
    <aside className="sidebar">
      <h2 className="brand">Shop Admin</h2>

      {pages.map((item) => (
        <button
          key={item.id}
          className={`nav-btn ${page === item.id ? "active" : ""}`}
          onClick={() => setPage(item.id)}
          aria-current={page === item.id ? "page" : undefined}
        >
          <span style={{ marginRight: 10 }}>{item.icon}</span>
          {item.label}
        </button>
      ))}
    </aside>
  );
}
