import React, { useState } from "react";
import axios from "axios";

function PurchaseForm() {
  const [mobileId, setMobileId] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const handlePurchase = () => {
    axios
      .post("http://localhost:6969/api/mobiles/purchase", {
        mobileId,
        customerName,
        quantity,
      })
      .then((res) => setMessage(res.data))
      .catch(err => {
  if (err.response && err.response.data) {
    const errors = err.response.data;
    if (typeof errors === "object") {
      const formatted = Object.values(errors).join("\n");
      setMessage(formatted);
    } else {
      setMessage(errors);
    }
  } else {
    setMessage("Error: " + err.message);
  }
});

  };

  return (
    <div className="card">
      <h2 className="section-title">Purchase Mobile</h2>
      <input
        type="number"
        placeholder="Mobile ID"
        value={mobileId}
        onChange={(e) => setMobileId(e.target.value)}
        className="input"
      />
      <input
        type="text"
        placeholder="Your Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        className="input"
      />
      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        className="input"
      />
      <button onClick={handlePurchase} className="btn">
        Purchase
      </button>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default PurchaseForm;
