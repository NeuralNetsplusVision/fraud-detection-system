
import { useState } from "react";
import useAuthWebSocket from "../Hooks/useAuthwebSocket";

export default function LiveFeed() {
  const [transactions, setTransactions] = useState([]);

  useAuthWebSocket((data) => {
    setTransactions((prev) => [data, ...prev]);
  });

  return (
    <div className="card">
      <h3>🟢 Live Transaction Feed</h3>

      <table width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Amount</th>
            <th>Country</th>
            <th>Score</th>
            <th>Decision</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((t, i) => (
            <tr key={i}>
              <td>{t.txn_id}</td>
              <td>${t.amount}</td>
              <td>{t.country}</td>
              <td>{t.score?.toFixed(2)}</td>
              <td>{t.decision}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
