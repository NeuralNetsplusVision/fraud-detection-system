
// src/components/ExplanationPanel.jsx
export default function ExplanationPanel({ rules }) {
  return (
    <div className="card">
      <h3>🧠 Why this decision?</h3>

      {rules.length === 0 ? (
        <p>No suspicious patterns detected.</p>
      ) : (
        <ul>
          {rules.map((r, i) => (
            <li key={i}>⚠️ {r}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
