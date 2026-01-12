
// src/components/RiskGauge.jsx
export default function RiskGauge({ score }) {
  const percent = Math.round(score * 100);

  let color = "green";
  if (percent > 70) color = "red";
  else if (percent > 40) color = "orange";

  return (
    <div className="card">
      <h3>📊 Risk Score</h3>

      <div style={{
        width: "100%",
        background: "#eee",
        borderRadius: 10
      }}>
        <div style={{
          width: `${percent}%`,
          background: color,
          color: "white",
          padding: 10,
          borderRadius: 10
        }}>
          {percent}%
        </div>
      </div>
    </div>
  );
}
