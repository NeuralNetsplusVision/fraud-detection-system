
// src/components/DecisionBadge.jsx
export default function DecisionBadge({ decision }) {
  const colors = {
    APPROVE: "green",
    REVIEW: "orange",
    BLOCK: "red"
  };

  return (
    <div style={{
      display: "inline-block",
      padding: "8px 16px",
      borderRadius: 20,
      background: colors[decision],
      color: "white",
      fontWeight: "bold",
      marginBottom: 10
    }}>
      {decision}
    </div>
  );
}
