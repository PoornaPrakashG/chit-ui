import { useState } from "react";
import api from "../services/api";

function Payment() {
  const [memberId, setMemberId] = useState("");
  const [amount, setAmount] = useState("");
  const [paid, setPaid] = useState(false);

  const save = () => {
    api.post("/transaction", {
      memberId,
      monthYear: "March 2026",
      commission: 3230,
      payableAmount: amount,
      paid,
      paidDate: paid ? "2026-03-05" : null,
      remark: paid ? "Paid" : "Pending"
    }).then(() => alert("Payment Saved"));
  };

  return (
    <div className="card">
      <h3>Monthly Payment</h3>
      <input placeholder="Member ID" onChange={e => setMemberId(e.target.value)} />
      <input placeholder="Amount" onChange={e => setAmount(e.target.value)} />
      <label><input type="checkbox" onChange={e => setPaid(e.target.checked)} /> Paid</label>
      <button onClick={save}>Save</button>
    </div>
  );
}

export default Payment;