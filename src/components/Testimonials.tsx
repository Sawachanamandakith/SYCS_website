import { TESTIMONIALS } from "../data/testimonials";
import FadeIn from "./FadeIn";

function Stars({ rating }: { rating: number }) {
  return (
    <div style={{ display: "flex", gap: 3, marginBottom: 18 }}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          style={{
            fontSize: 15,
            color: i < rating ? "#FFB020" : "rgba(255,255,255,0.12)",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" style={{ padding: "100px 5%" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span style={{ color: "#7C5CFF", fontWeight: 700, fontSize: 13, letterSpacing: 3, textTransform: "uppercase" }}>
            Testimonials
          </span>
          <h2 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 900, marginTop: 12, letterSpacing: -0.5 }}>
            What Our Clients Say
          </h2>
          <p style={{ color: "#6b7280", marginTop: 14, fontSize: 16, maxWidth: 520, margin: "14px auto 0" }}>
            Real feedback from businesses running on SYCS-built systems.
          </p>
        </div>
      </FadeIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
        {TESTIMONIALS.map((review, index) => (
          <FadeIn key={review.name + index} delay={index * 0.1}>
            <div className="card" style={{ height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  right: 28,
                  fontSize: 42,
                  fontWeight: 900,
                  color: `${review.color}22`,
                  lineHeight: 1,
                  userSelect: "none",
                }}
              >
                "
              </div>
              <Stars rating={review.rating} />
              <p style={{ color: "#aaa", fontSize: 14.5, lineHeight: 1.75, marginBottom: 28, flexGrow: 1 }}>
                {review.quote}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    background: `${review.color}22`,
                    border: `1px solid ${review.color}44`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    flexShrink: 0,
                  }}
                >
                  {review.emoji}
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14, color: "#fff" }}>{review.name}</div>
                  <div style={{ color: "#6b7280", fontSize: 12, marginTop: 2 }}>{review.role}</div>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
