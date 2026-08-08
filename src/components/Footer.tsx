export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.07)",
        padding: "36px 5%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 16,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: "linear-gradient(135deg,#2F6FED,#8B5CF6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
            fontWeight: 900,
          }}
        >
          S
        </div>
        <span style={{ fontWeight: 800, fontSize: 15 }}>
          SYCS <span style={{ color: "#2F6FED" }}>Soft Technologies</span>
        </span>
      </div>
      <div style={{ color: "#555", fontSize: 13 }}>© 2026 SYCS Soft Technologies. All rights reserved.</div>
      <div style={{ display: "flex", gap: 20 }}>
        {["Privacy", "Terms", "Cookies"].map((link) => (
          <span key={link} style={{ color: "#555", fontSize: 13, cursor: "pointer", transition: "color 0.2s" }}>
            {link}
          </span>
        ))}
      </div>
    </footer>
  );
}
