
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import { useState } from "react";
import useAuthWebSocket from "../hooks/useAuthWebSocket";

export default function RiskChart() {
  const [data, setData] = useState([]);

  useAuthWebSocket(txn => {
    setData(d => [
      ...d.slice(-20),
      { score: txn.score, time: new Date().toLocaleTimeString() }
    ]);
  });

  return (
    <div className="card">
      <h3>📈 Live Fraud Risk</h3>
      <LineChart width={500} height={250} data={data}>
        <XAxis dataKey="time" />
        <YAxis domain={[0, 1]} />
        <Tooltip />
        <Line type="monotone" dataKey="score" stroke="#e74c3c" />
      </LineChart>
    </div>
  );
}
