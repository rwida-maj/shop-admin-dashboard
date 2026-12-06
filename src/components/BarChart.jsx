
export default function BarChart({ title, data }) {
  const maxValue = Math.max(
    1,
    ...data.map((item) => item.value)
  );

  return (
    <section className="card">
      <h3>{title}</h3>

      {data.map((item) => (
        <div className="bar-row" key={item.label}>
          <span className="bar-label">
            {item.label}
          </span>

          <div
            className="bar-track"
            role="meter"
            aria-label={item.label}
            aria-valuemin={0}
            aria-valuemax={maxValue}
            aria-valuenow={item.value}
          >
            <div
              className="bar"
              style={{
                width: `${(item.value / maxValue) * 100}%`,
                backgroundColor: item.color,
                transition: "width 0.5s ease",
              }}
            />
          </div>

          <span className="bar-value">
            {item.value}
          </span>
        </div>
      ))}
    </section>
  );
}
