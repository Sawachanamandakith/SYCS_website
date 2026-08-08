import { TEAM } from "../data/constants";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" style={{ padding: "100px 5%", background: "rgba(255,255,255,0.015)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
        <FadeIn>
          <div style={{ position: "relative" }}>
            <div
              style={{
                background: "linear-gradient(135deg,rgba(47,111,237,0.28),rgba(139,92,246,0.18))",
                borderRadius: 24,
                padding: "60px 40px",
                border: "1px solid rgba(47,111,237,0.2)",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 80, marginBottom: 16 }}>🖥️</div>
              <div style={{ fontSize: 34, fontWeight: 900, color: "#2F6FED" }}>SYCS</div>
              <div style={{ fontSize: 14, color: "#8b93a7", letterSpacing: 3, textTransform: "uppercase", marginTop: 4 }}>
                Soft Technologies
              </div>
            </div>
            {[
              { e: "⭐", t: "Trusted Delivery", c: "#FFB020", pos: { top: -16, right: -16 } },
              { e: "🚀", t: "Fast Turnaround", c: "#2F6FED", pos: { bottom: -16, left: -16 } },
            ].map((badge) => (
              <div
                key={badge.t}
                style={{
                  position: "absolute",
                  ...badge.pos,
                  background: "#0B1220",
                  border: `1px solid ${badge.c}44`,
                  borderRadius: 14,
                  padding: "10px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span style={{ fontSize: 18 }}>{badge.e}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: badge.c }}>{badge.t}</span>
              </div>
            ))}
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div>
            <span style={{ color: "#7C5CFF", fontWeight: 700, fontSize: 13, letterSpacing: 3, textTransform: "uppercase" }}>
              About Us
            </span>
            <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 900, marginTop: 12, marginBottom: 20, lineHeight: 1.2 }}>
              We Build The <span style={{ color: "#2F6FED" }}>Systems</span> Behind Your Business
            </h2>
            <p style={{ color: "#8b93a7", fontSize: 15, lineHeight: 1.8, marginBottom: 20 }}>
              SYCS Soft Technologies is a custom software development company delivering Inventory & POS
              systems, ERP systems, and e-commerce platforms built around how your business actually works.
            </p>
            <p style={{ color: "#8b93a7", fontSize: 15, lineHeight: 1.8, marginBottom: 36 }}>
              From first requirement to go-live and beyond, our team designs, builds, and supports software
              that's reliable, scalable, and easy for your staff to use every day.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <div
                style={{
                  textAlign: "center",
                  background: "rgba(47,111,237,0.1)",
                  borderRadius: 16,
                  padding: "20px 24px",
                  border: "1px solid rgba(47,111,237,0.2)",
                }}
              >
                <div style={{ fontSize: 26, fontWeight: 900, color: "#2F6FED" }}>5+</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>Years Active</div>
              </div>
              <div
                style={{
                  textAlign: "center",
                  background: "rgba(139,92,246,0.1)",
                  borderRadius: 16,
                  padding: "20px 24px",
                  border: "1px solid rgba(139,92,246,0.2)",
                }}
              >
                <div style={{ fontSize: 26, fontWeight: 900, color: "#8B5CF6" }}>40+</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>Happy Clients</div>
              </div>
              <div
                style={{
                  textAlign: "center",
                  background: "rgba(255,176,32,0.1)",
                  borderRadius: 16,
                  padding: "20px 24px",
                  border: "1px solid rgba(255,176,32,0.2)",
                }}
              >
                <div style={{ fontSize: 26, fontWeight: 900, color: "#FFB020" }}>100+</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>Systems Delivered</div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>

      <FadeIn delay={0.1}>
        <div style={{ marginTop: 80, textAlign: "center" }}>
          <span style={{ color: "#8B5CF6", fontWeight: 700, fontSize: 13, letterSpacing: 3, textTransform: "uppercase" }}>
            Our People
          </span>
          <h3 style={{ fontSize: "clamp(26px,4vw,38px)", fontWeight: 900, marginTop: 12, marginBottom: 40 }}>
            Meet The Team
          </h3>
          <div style={{ display: "flex", gap: 24, justifyContent: "center", flexWrap: "wrap" }}>
            {TEAM.map((member) => (
              <div key={member.name + member.role} className="card" style={{ width: 220, textAlign: "center" }}>
                <div
                  style={{
                    width: 70,
                    height: 70,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg,#2F6FED,#8B5CF6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 32,
                    margin: "0 auto 16px",
                  }}
                >
                  {member.emoji}
                </div>
                <div style={{ fontWeight: 800, fontSize: 15, color: "#fff" }}>{member.name}</div>
                <div style={{ color: "#6b7280", fontSize: 12, marginTop: 4 }}>{member.role}</div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
