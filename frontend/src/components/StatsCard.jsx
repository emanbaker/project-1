import React from "react";

export default function StatsCard({ title, value, extra, type }) {
  const getBg = () => {
    if (type === "circle") return "linear-gradient(135deg, rgba(0,80,120,0.4), rgba(0,40,80,0.6))";
    if (type === "wave") return "linear-gradient(135deg, rgba(80,20,150,0.4), rgba(40,10,100,0.6))";
    return "linear-gradient(135deg, rgba(80,20,150,0.3), rgba(120,40,200,0.2))";
  };

  return (
    <div style={{
      flex: 1,
      background: getBg(),
      border: "1px solid rgba(255,255,255,0.05)",
      borderRadius: "12px",
      padding: "16px 18px",
      textAlign: "right",
      position: "relative",
      overflow: "hidden",
      minHeight: "100px"
    }}>
      <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "11px", marginBottom: "6px" }}>{title}</p>
      <h2 style={{ color: "white", fontSize: "28px", margin: "0 0 3px", fontWeight: "700" }}>{value}</h2>
      {extra && <p style={{ color: "#00ff88", fontSize: "11px", margin: 0 }}>↑ {extra}</p>}

      {type === "circle" && (
        <div style={{ position: "absolute", bottom: "10px", left: "15px" }}>
          <svg width="50" height="50" viewBox="0 0 50 50">
            <circle cx="25" cy="25" r="20" fill="none" stroke="rgba(0,188,212,0.15)" strokeWidth="4"/>
            <circle cx="25" cy="25" r="20" fill="none" stroke="#00bcd4" strokeWidth="4"
              strokeDasharray="88 125" strokeLinecap="round" transform="rotate(-90 25 25)"
              style={{ filter: "drop-shadow(0 0 4px #00bcd4)" }}/>
          </svg>
        </div>
      )}

      {type === "wave" && (
        <div style={{ position: "absolute", bottom: "8px", left: "5px", right: "5px", height: "35px" }}>
          <svg viewBox="0 0 120 35" style={{ width: "100%", height: "100%" }}>
            <polyline points="0,28 18,20 30,25 45,12 60,18 75,8 90,14 110,6 120,10"
              fill="none" stroke="rgba(0,188,212,0.6)" strokeWidth="1.5"/>
          </svg>
        </div>
      )}

      {type === "line" && (
        <div style={{ position: "absolute", bottom: "8px", left: "5px", right: "5px", height: "35px" }}>
          <svg viewBox="0 0 120 35" style={{ width: "100%", height: "100%" }}>
            <polyline points="0,30 20,25 40,27 60,12 80,6 100,10 120,4"
              fill="none" stroke="rgba(0,255,136,0.7)" strokeWidth="1.5"/>
          </svg>
        </div>
      )}
    </div>
  );
}