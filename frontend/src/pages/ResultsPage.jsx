import React from "react";
import { useNavigate } from "react-router-dom";

export default function ResultsPage() {
  const navigate = useNavigate();

  const result = {
    score: "95%",
    description: "نسبة العربية ونحديث على حذاء الرياضي شليد، بالأبارية. ومن يحنسلحة والراحة الراحة والتصميم",
    ad: '"إعلانات حذاء رياضي، معلد نجية مداية" "ابيب التواصل الاجتماعي متجاعك منابه"',
    hashtags: "#موضة #حذاء_رياضي #متجر_إلكتروني #متجر_إلكتروني",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert("تم النسخ!");
  };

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
            <div style={{ display: "flex", gap: "8px" }}>
              <div style={{ position: "relative", width: "30px", height: "30px", borderRadius: "50%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "#aaa", cursor: "pointer", fontSize: "13px" }}>
                🔔
                <div style={{ position: "absolute", top: "-2px", right: "-2px", width: "8px", height: "8px", borderRadius: "50%", background: "#ff4444" }} />
              </div>
              <div style={{ width: "30px", height: "30px", borderRadius: "50%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", color: "#aaa", cursor: "pointer", fontSize: "13px" }}>?</div>
            </div>
            <div style={{ color: "#00bcd4", fontWeight: "bold", fontSize: "16px" }}>SmartShop AI</div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "linear-gradient(135deg, #1a6b8a, #4a2080)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold", fontSize: "14px", border: "2px solid rgba(0,188,212,0.3)" }}>S</div>
              <span style={{ color: "#ccc", fontSize: "13px" }}>SmartShop User</span>
            </div>
          </div>

          <h1 style={{ color: "white", textAlign: "center", fontSize: "22px", marginBottom: "20px" }}>AI Result</h1>

          <div style={{ display: "flex", gap: "20px", direction: "rtl" }}>

            {/* يمين - النتائج */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "12px" }}>

              {/* Score */}
              <div style={{
                background: "rgba(5, 10, 22, 0.6)",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "14px", padding: "15px 20px",
                display: "flex", justifyContent: "space-between", alignItems: "center"
              }}>
                <div>
                  <p style={{ color: "#888", fontSize: "11px", margin: "0 0 3px", textAlign: "right" }}>مقياس الجودة</p>
                  <p style={{ color: "#00ff88", fontWeight: "bold", margin: 0, fontSize: "14px" }}>ممتاز</p>
                </div>
                <div style={{
                  width: "80px", height: "80px", borderRadius: "50%",
                  border: "4px solid #00bcd4",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "20px", fontWeight: "bold", color: "white",
                  boxShadow: "0 0 20px rgba(0,188,212,0.4)",
                  background: "rgba(0,188,212,0.05)"
                }}>{result.score}</div>
                <h3 style={{ color: "white", margin: 0, fontSize: "15px" }}>المحتوى المُنشأ</h3>
              </div>

              {/* Sections */}
              {[
                { title: "وصف المنتج", content: result.description },
                { title: "إعلانات التواصل الاجتماعي", content: result.ad },
                { title: "الوسوم المقترحة", content: result.hashtags },
              ].map((section, i) => (
                <div key={i} style={{
                  background: "rgba(5, 10, 22, 0.6)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  borderRadius: "14px", padding: "14px 18px"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                    <button onClick={() => copyToClipboard(section.content)} style={{
                      backgroundColor: "rgba(0,188,212,0.1)",
                      color: "#00bcd4", border: "1px solid rgba(0,188,212,0.2)",
                      borderRadius: "6px", padding: "3px 10px",
                      cursor: "pointer", fontSize: "11px", display: "flex", alignItems: "center", gap: "4px"
                    }}>نسخ 📋</button>
                    <h4 style={{ color: "#00bcd4", margin: 0, fontSize: "13px" }}>{section.title}</h4>
                  </div>
                  <p style={{ color: "#aaa", fontSize: "12px", textAlign: "right", lineHeight: "1.6", margin: 0 }}>
                    {section.content}
                  </p>
                </div>
              ))}
            </div>

            {/* يسار - الصورة */}
            <div style={{
              flex: 1,
              background: "rgba(5, 10, 22, 0.6)",
              border: "1px solid rgba(255,255,255,0.05)",
              borderRadius: "14px",
              padding: "18px",
              display: "flex",
              flexDirection: "column",
              gap: "15px"
            }}>
              <h3 style={{ color: "white", textAlign: "right", fontSize: "15px", margin: 0 }}>الصورة المُحسَّنة</h3>
              <img
                src={result.image}
                alt="product"
                style={{ width: "100%", borderRadius: "10px", objectFit: "cover", border: "1px solid rgba(0,188,212,0.2)", flex: 1 }}
              />
              <div style={{ display: "flex", gap: "10px" }}>
                <button style={{
                  flex: 1, background: "linear-gradient(135deg, #00bcd4, #006080)",
                  color: "white", border: "none", borderRadius: "8px",
                  padding: "10px", cursor: "pointer", fontWeight: "bold", fontSize: "13px"
                }}>تحميل الصورة</button>
                <button style={{
                  flex: 1, background: "linear-gradient(135deg, #cc00cc, #7c3aed)",
                  color: "white", border: "none", borderRadius: "8px",
                  padding: "10px", cursor: "pointer", fontWeight: "bold", fontSize: "13px"
                }}>تعديل الصورة</button>
              </div>
            </div>

          </div>

          {/* زر العودة */}
          <button onClick={() => navigate("/")} style={{
            marginTop: "15px",
            background: "rgba(0,188,212,0.08)",
            color: "#00bcd4", border: "1px solid rgba(0,188,212,0.2)",
            borderRadius: "10px", padding: "10px 20px",
            cursor: "pointer", fontWeight: "bold", fontSize: "13px",
            width: "100%"
          }}>← العودة للداشبورد</button>

        </div>

        {/* Sidebar */}
        <div style={{
          width: "190px",
          background: "rgba(5, 10, 22, 0.8)",
          borderLeft: "1px solid rgba(255,255,255,0.04)",
          display: "flex", flexDirection: "column",
          flexShrink: 0, direction: "rtl"
        }}>
          <div style={{ padding: "20px 15px 15px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
            <div style={{ color: "#00bcd4", fontWeight: "bold", fontSize: "14px" }}>SmartShop AI</div>
          </div>
          <div style={{ padding: "10px 0" }}>
            {[
              { name: "لوحة التحكم", icon: "▦", active: false },
              { name: "منتجاتي", icon: "◈", active: false },
              { name: "توليد المحتوى", icon: "✦", active: true },
              { name: "تحسين الصور", icon: "◻", active: false },
              { name: "الإعدادات", icon: "⚙", active: false },
            ].map((item, i) => (
              <div key={i} style={{
                padding: "11px 15px",
                color: item.active ? "#ffffff" : "#3a4560",
                backgroundColor: item.active ? "rgba(0,188,212,0.08)" : "transparent",
                borderRight: item.active ? "2px solid #00bcd4" : "2px solid transparent",
                fontSize: "12px", display: "flex", alignItems: "center",
                gap: "8px", cursor: "pointer", marginBottom: "2px"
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