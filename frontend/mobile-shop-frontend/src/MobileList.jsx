import React, { useEffect, useState } from "react";
import axios from "axios";

function MobileList() {
  const [mobiles, setMobiles] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:6969/api/mobiles")
      .then((res) => setMobiles(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="card">
      <h2 className="section-title">Available Mobiles</h2>
      <ul className="list">
        {mobiles.map((m) => (
          <li key={m.id} className="list-item">
            <span className="font-semibold">{m.brand} {m.model}</span>
            <span> – ₹{m.price}</span>
            <span className="stock"> ({m.stock} in stock)</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MobileList;
