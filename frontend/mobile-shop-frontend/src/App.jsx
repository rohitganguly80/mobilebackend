import React from "react";
import MobileList from "./MobileList";
import PurchaseForm from "./PurchaseForm";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1 className="app-title">📱 Mobile Shop</h1>
      <MobileList />
      <PurchaseForm />
    </div>
  );
}

export default App;
