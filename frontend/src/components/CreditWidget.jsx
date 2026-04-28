import React, { useState } from "react";

export default function CreditWidget() {
  const [credits] = useState(100);

  return (
    <div style={{
      background: "linear-gradient(135deg, rgba(0,30,60,0.6), rgba(0,20,50,0.8))",
      border: "1px solid rgba(0,188,212,0.1)",
      borderRadius: "12px",
      padding: "14px 22px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "5px"
    }}>
      <button style={{
        background: "linear-gradient(135deg, #cc00cc, #7c3aed)",
        color: "white",
        border: "none",
        borderRadius: "8px",
        padding: "8px 18px",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "13px",
        boxShadow: "0 0 12px rgba(200,0,200,0.3)"
      }}>
        شراء كريديت
      </button>
      <div style={{ textAlign: "right" }}>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", margin: "0 0 3px" }}>الكريديت المتاح</p>
        <h3 style={{ color: "#00bcd4", fontSize: "22px", margin: 0, fontWeight: "700" }}>{credits}</h3>
      </div>
    </div>
  );
}