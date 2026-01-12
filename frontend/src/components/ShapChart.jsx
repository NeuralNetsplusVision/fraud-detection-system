export default function ShapChart({ values }) {
  if (!values || values.length === 0) return null;

  return (
    <div className="card">
      <h3>🔍 Feature Impact (SHAP)</h3>

      {values
        .sort((a, b) => Math.abs(b.value) - Math.abs(a.value))
        .map((item, i) => (
          <div key={i} style={{ marginBottom: "8px" }}>
            <strong>{item.feature}</strong>

            <div
              style={{
                height: "8px",
                width: `${Math.min(Math.abs(item.value) * 100, 100)}%`,
                background: item.value > 0 ? "#e74c3c" : "#2ecc71",
                marginTop: "4px",
                borderRadius: "4px"
              }}
            />

            <small>
              {item.value > 0 ? "↑ increases risk" : "↓ decreases risk"} (
              {item.value.toFixed(3)})
            </small>
          </div>
        ))}
    </div>
  );
}
