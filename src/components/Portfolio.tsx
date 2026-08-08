import { PORTFOLIO } from "../data/constants";
import FadeIn from "./FadeIn";

export default function Portfolio() {
  return (
    <section id="portfolio" style={{ padding: "100px 5%" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{ color: "#8B5CF6", fontWeight: 700, fontSize: 13, letterSpacing: 3, textTransform: "uppercase" }}>
            Our Work
          </span>
          <h2 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 900, marginTop: 12, letterSpacing: -0.5 }}>
            Featured Projects
          </h2>
          <p style={{ color: "#6b7280", marginTop: 14, fontSize: 16 }}>
            A glimpse of the systems we've built for our clients.
          </p>
        </div>
      </FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
        {PORTFOLIO.map((project, index) => (
          <FadeIn key={project.title} delay={index * 0.1}>
            <div
              className="card"
              style={{
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: 140,
                  background: `linear-gradient(135deg, ${project.color}33, ${project.color}11)`,
                  borderRadius: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 48,
                  marginBottom: 20,
                  border: `1px solid ${project.color}22`,
                }}
              >
                {project.emoji}
              </div>
              <span className="tag" style={{ background: `${project.color}22`, color: project.color, marginBottom: 10 }}>
                {project.tag}
              </span>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginTop: 8, color: "#fff" }}>{project.title}</h3>
              <div style={{ marginTop: 14, color: "#666", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                View Case Study →
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
