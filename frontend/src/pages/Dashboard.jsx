import React, { useState } from "react";
import ProductCard from "../components/ProductCard";
import StatsCard from "../components/StatsCard";
import CreditWidget from "../components/CreditWidget";

export default function Dashboard() {
  const [products] = useState([
    { _id: "1", name: "ساعة يد عصرية - تصميم كلاسيكي", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100" },
    { _id: "2", name: "ساعة الوفر صهواند كلاسيكي", image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?w=100" },
    { _id: "3", name: "حذاء رياضي عصري", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100" },
    { _id: "4", name: "ساعة يد فاخرة", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100" },
    { _id: "5", name: "حذاء كلاسيكي", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100" },
    { _id: "6", name: "ساعة رياضية", image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?w=100" },
  ]);

  const [stats] = useState({ totalProducts: 1240, savedHours: 850, engagement: "92%" });

  return (
    <div style={{
      width: "100vw", minHeight: "100vh",
      background: "radial-gradient(ellipse at 30% 20%, #0d1f4a 0%, #070d1f 50%, #050a18 100%)",
      display: "flex", alignItems: "flex-start", justifyContent: "center",
      padding: "30px 20px"
    }}>
      <div style={{
        width: "100%", maxWidth: "1200px",
        background: "rgba(8, 14, 30, 0.95)",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: "20px",
        display: "flex",
        flexDirection: "row",
        overflow: "hidden",
        minHeight: "85vh",
        boxShadow: "0 0 60px rgba(0,100,200,0.1)"
      }}>

        {/* المحتوى الرئيسي */}
        <div style={{ flex: 1, padding: "20px 25px", overflow: "auto", direction: "rtl" }}>

          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", direction: "ltr" }}>
            
            {/* يسار - أيقونات */}
            <div style={{ display: "flex", gap: "8px" }}>
              <div style={{ position: "relative", width: "30px", height: "30px", borderRadius: "50%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "#aaa", cursor: "pointer", fontSize: "13px" }}>
                🔔
                <div style={{ position: "absolute", top: "-2px", right: "-2px", width: "8px", height: "8px", borderRadius: "50%", background: "#ff4444" }} />
              </div>
              <div style={{ width: "30px", height: "30px", borderRadius: "50%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "#aaa", cursor: "pointer", fontSize: "13px" }}>?</div>
            </div>

            {/* وسط */}
            <div style={{ color: "#00bcd4", fontWeight: "bold", fontSize: "16px" }}>SmartShop AI</div>

            {/* يمين - المستخدم */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "linear-gradient(135deg, #1a6b8a, #4a2080)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold", fontSize: "14px", border: "2px solid rgba(0,188,212,0.3)" }}>S</div>
              <span style={{ color: "#ccc", fontSize: "13px" }}>SmartShop User</span>
            </div>

          </div>

          {/* Action Hub */}
          <h1 style={{ color: "white", textAlign: "right", fontSize: "22px", marginBottom: "15px", fontWeight: "600" }}>Action Hub</h1>

          {/* Welcome */}
          <div style={{
            background: "linear-gradient(135deg, rgba(0,60,120,0.3), rgba(60,10,120,0.2))",
            border: "1px solid rgba(255,255,255,0.05)",
            borderRadius: "12px",
            padding: "18px 22px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "15px"
          }}>
            <button style={{
              background: "linear-gradient(135deg, #00bcd4, #6020c0)",
              color: "white", border: "none", borderRadius: "8px",
              padding: "9px 20px", cursor: "pointer", fontWeight: "bold", fontSize: "13px"
            }}>توليد سريع</button>
            <div style={{ textAlign: "right" }}>
              <h3 style={{ color: "white", margin: "0 0 4px", fontSize: "17px" }}>أهلاً بك مجدداً!</h3>
              <p style={{ color: "#556", fontSize: "12px", margin: 0 }}>جاهز لرفع مبيعاتك؟</p>
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "12px", marginBottom: "15px" }}>
            <StatsCard title="المنتجات التي تم إنشاؤها" value={stats.totalProducts} extra="+15%" type="line" />
            <StatsCard title="الوقت الموفر (ساعة)" value={stats.savedHours} type="circle" />
            <StatsCard title="تفاعل الجمهور" value={stats.engagement} type="wave" />
          </div>

          <CreditWidget />

          {/* Products */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "15px 0 10px" }}>
            <span style={{ color: "#2a3450", fontSize: "11px" }}>المعونتد</span>
            <h2 style={{ color: "white", margin: 0, fontSize: "16px" }}>أحدث المنتجات</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", paddingBottom: "20px" }}>
            {products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>

        {/* Sidebar - يمين */}
        <div style={{
          width: "190px",
          background: "rgba(5, 10, 22, 0.8)",
          borderLeft: "1px solid rgba(255,255,255,0.04)",
          display: "flex",
          flexDirection: "column",
          flexShrink: 0,
          direction: "rtl"
        }}>
          <div style={{ padding: "20px 15px 15px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
            <div style={{ color: "#00bcd4", fontWeight: "bold", fontSize: "14px" }}>SmartShop AI</div>
          </div>
          <div style={{ padding: "10px 0" }}>
            {[
              { name: "لوحة التحكم", icon: "▦", active: true },
              { name: "منتجاتي", icon: "◈", active: false },
              { name: "توليد المحتوى", icon: "✦", active: false },
              { name: "تحسين الصور", icon: "◻", active: false },
              { name: "الإعدادات", icon: "⚙", active: false },
            ].map((item, i) => (
              <div key={i} style={{
                padding: "11px 15px",
                color: item.active ? "#ffffff" : "#3a4560",
                backgroundColor: item.active ? "rgba(0,188,212,0.08)" : "transparent",
                borderRight: item.active ? "2px solid #00bcd4" : "2px solid transparent",
                fontSize: "12px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                marginBottom: "2px"
              }}>
                <span style={{ color: item.active ? "#00bcd4" : "#2a3450", fontSize: "14px" }}>{item.icon}</span>
                {item.name}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}