
import { useState } from "react";

export default function TransactionForm({ onSubmit }) {
  const [form, setForm] = useState({
    txn_id: "",
    amount: "",
    customer_age_days: "",
    chargeback_count_12m: "",
    failed_logins_last_24h: "",
    card_present: true,
    merchant_id_len: "",
    device_id_len: "",
    country: ""
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>➕ New Transaction</h3>

      {Object.keys(form).map((key) => (
        key !== "card_present" ? (
          <input
            key={key}
            name={key}
            placeholder={key}
            value={form[key]}
            onChange={handleChange}
          />
        ) : (
          <label key={key}>
            <input
              type="checkbox"
              name={key}
              checked={form[key]}
              onChange={handleChange}
            />
            Card Present
          </label>
        )
      ))}

      <button type="submit">Score Transaction</button>
    </form>
  );
}
