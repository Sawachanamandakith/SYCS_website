import { SERVICES } from "../data/constants";
import FadeIn from "./FadeIn";

export default function Services() {
  return (
    <section id="services" style={{ padding: "100px 5%", background: "rgba(255,255,255,0.015)" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{ color: "#2F6FED", fontWeight: 700, fontSize: 13, letterSpacing: 3, textTransform: "uppercase" }}>
            What We Do
          </span>
          <h2 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 900, marginTop: 12, letterSpacing: -0.5 }}>
            Our Core Services
          </h2>
          <p style={{ color: "#6b7280", marginTop: 14, fontSize: 16, maxWidth: 520, margin: "14px auto 0" }}>
            Custom software solutions built to run your business smoothly, end to end.
          </p>
        </div>
      </FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 24 }}>
        {SERVICES.map((service, index) => (
          <FadeIn key={service.title} delay={index * 0.12}>
            <div className="card" style={{ height: "100%" }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: `${service.color}22`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26,
                  marginBottom: 20,
                  border: `1px solid ${service.color}44`,
                }}
              >
                {service.icon}
              </div>
              <h3 style={{ fontSize: 19, fontWeight: 800, marginBottom: 10, color: "#fff" }}>{service.title}</h3>
              <p style={{ color: "#8b93a7", fontSize: 14, lineHeight: 1.7 }}>{service.desc}</p>
              <div style={{ marginTop: 24, color: service.color, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
                Learn More →
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
