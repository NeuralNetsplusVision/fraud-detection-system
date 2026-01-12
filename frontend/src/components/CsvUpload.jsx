
// src/components/CsvUpload.jsx
import { uploadCSV } from "../api/fraudApi";

export default function CsvUpload() {
  async function handleUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    await uploadCSV(file);
    alert("CSV uploaded & processed");
  }

  return (
    <div className="card">
      <h3>📂 Batch CSV Scoring</h3>
      <input type="file" accept=".csv" onChange={handleUpload} />
    </div>
  );
}
