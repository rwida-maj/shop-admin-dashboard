
export default function StatCard({
  label,
  value,
  icon: Icon,
  color,
  description,
}) {
  return (
    <div className="stat-card">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span className="stat-label">{label}</span>

        <div
          style={{
            backgroundColor: `${color}15`,
            color: color,
            padding: 10,
            borderRadius: 12,
            display: "flex",
          }}
        >
          <Icon size={22} strokeWidth={1.8} />
        </div>
      </div>

      <span className="stat-value">{value}</span>

      <span
        className="muted"
        style={{ fontSize: 12 }}
      >
        {description}
      </span>
    </div>
  );
}
