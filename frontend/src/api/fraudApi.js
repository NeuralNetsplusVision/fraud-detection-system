export async function scoreTransaction(txn) {
  const res = await fetch("http://localhost:8000/transaction", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(txn)
  });
  return res.json();
}

export async function uploadCSV(file) {
  const form = new FormData();
  form.append("file", file);
  return fetch("http://localhost:8000/batch", { method: "POST", body: form });
}

export async function fetchAudit() {
  return fetch("http://localhost:8000/audit").then(r => r.json());
}
