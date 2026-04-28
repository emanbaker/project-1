import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div style={{
      background: "rgba(8, 15, 35, 0.8)",
      border: "1px solid rgba(255,255,255,0.05)",
      borderRadius: "12px",
      padding: "14px",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      transition: "all 0.3s",
      cursor: "pointer"
    }}
      onMouseEnter={e => {
        e.currentTarget.style.border = "1px solid rgba(0,188,212,0.3)";
        e.currentTarget.style.background = "rgba(0,188,212,0.05)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.border = "1px solid rgba(255,255,255,0.05)";
        e.currentTarget.style.background = "rgba(8,15,35,0.8)";
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "60px", height: "60px", borderRadius: "8px", objectFit: "cover", border: "1px solid rgba(255,255,255,0.08)" }}
        />
        <span style={{ color: "white", fontWeight: "600", fontSize: "12px", textAlign: "right", flex: 1, marginRight: "10px", lineHeight: "1.4" }}>
          {product.name}
        </span>
      </div>

      <p style={{ color: "#2a3450", fontSize: "11px", textAlign: "right", margin: 0 }}>منذ ساعتين</p>

      <div style={{ display: "flex", gap: "6px" }}>
        <button
          onClick={() => navigate("/results")}
          style={{
            background: "linear-gradient(135deg, #cc00cc, #7c3aed)",
            color: "white", border: "none", borderRadius: "6px",
            padding: "5px 10px", cursor: "pointer", fontSize: "11px",
            fontWeight: "bold", flex: 1,
            boxShadow: "0 0 8px rgba(200,0,200,0.2)"
          }}>
          تعديل المحتوى
        </button>
        <button style={{
          background: "linear-gradient(135deg, #006080, #004060)",
          color: "white", border: "none", borderRadius: "6px",
          padding: "5px 10px", cursor: "pointer", fontSize: "11px",
          fontWeight: "bold", flex: 1,
          boxShadow: "0 0 8px rgba(0,188,212,0.15)"
        }}>
          تحميل الصورة
        </button>
      </div>
    </div>
  );
}