
// src/components/AuditTrail.jsx
import { useEffect, useState } from "react";
import { fetchAudit } from "../api/fraudApi";

export default function AuditTrail() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchAudit().then(setLogs);
  }, []);

  return (
    <div className="card">
      <h3>📜 Audit Trail</h3>

      <ul>
        {logs.map((l, i) => (
          <li key={i}>
            [{new Date(l.time).toLocaleTimeString()}]  
            TXN {l.txn_id} → {l.decision} ({l.score.toFixed(2)})
          </li>
        ))}
      </ul>
    </div>
  );
}
