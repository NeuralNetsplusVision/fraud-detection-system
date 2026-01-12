
import { authFetch } from "./authFetch";

export async function submitTransaction(txn) {
  const res = await authFetch("http://localhost:8000/transaction", {
    method: "POST",
    body: JSON.stringify(txn)
  });

  return res.json();
}

export async function fetchAuditLogs() {
  const res = await authFetch("http://localhost:8000/audit");
  return res.json();
}
