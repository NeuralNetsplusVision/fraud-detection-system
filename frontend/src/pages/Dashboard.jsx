
import { useState } from "react";
import { scoreTransaction } from "../api/fraudApi";
import LiveFeed from "../components/LiveFeed";
import RiskGauge from "../components/RiskGauge";
import DecisionBadge from "../components/DecisionBadge";
import ExplanationPanel from "../components/ExplanationPanel";
import CsvUpload from "../components/CsvUpload";
import AuditTrail from "../components/AuditTrail";
import TransactionForm from "../components/TransactionForm";

<TransactionForm onSubmit={submit} />


export default function Dashboard() {
  const [txns, setTxns] = useState([]);
  const [current, setCurrent] = useState(null);

  async function submit(txn) {
    const res = await scoreTransaction(txn);
    setCurrent(res);
    setTxns([{ ...txn, ...res }, ...txns]);
  }

  return (
    <>
      <h1>🚨 Fraud Detection Dashboard</h1>
      <LiveFeed transactions={txns} />
      {current && (
        <>
          <RiskGauge score={current.score} />
          <DecisionBadge decision={current.decision} />
          <ExplanationPanel rules={current.findings} />
        </>
      )}
      <CsvUpload />
      <AuditTrail />
    </>
  );
}
