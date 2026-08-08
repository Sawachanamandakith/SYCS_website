import { useState } from "react";
import FadeIn from "./FadeIn";

const CONTACT_INFO = [
  {
    icon: "📧",
    label: "Email",
    val: "sycsechnologies@gmail.com",
    href: "mailto:sycsechnologies@gmail.com",
    copyVal: "sycsechnologies@gmail.com",
    color: "#2F6FED",
  },
  {
    icon: "📞",
    label: "Phone",
    val: "+94 77 287 6910",
    href: "tel:+94772876910",
    copyVal: "+94772876910",
    color: "#8B5CF6",
  },
  {
    icon: "📍",
    label: "Location",
    val: "Sri Lanka",
    href: undefined,
    copyVal: undefined,
    color: "#7C5CFF",
  },
  {
    icon: "⏰",
    label: "Working Hours",
    val: "Mon–Sat, 9AM–6PM",
    href: undefined,
    copyVal: undefined,
    color: "#FFB020",
  },
];

export default function Contact() {
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopy = (contact: (typeof CONTACT_INFO)[number]) => {
    if (!contact.copyVal) return;

    navigator.clipboard?.writeText(contact.copyVal).then(() => {
      setCopiedLabel(contact.label);

      setTimeout(() => {
        setCopiedLabel((current) => (current === contact.label ? null : current));
      }, 1800);
    });
  };

  const handleSend = () => {
    if (!name || !email || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    const to = "sycsechnologies@gmail.com";

    const mailSubject = encodeURIComponent(subject || "New Website Inquiry");

    const body = encodeURIComponent(
      `Name: ${name}\n\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    window.location.href = `mailto:${to}?subject=${mailSubject}&body=${body}`;
  };

  return (
    <section id="contact" style={{ padding: "100px 5%" }}>
      <FadeIn>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span
            style={{
              color: "#FFB020",
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            Get In Touch
          </span>
          <h2 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 900, marginTop: 12, letterSpacing: -0.5 }}>
            Let's Build Your System
          </h2>
          <p style={{ color: "#6b7280", marginTop: 14, fontSize: 16, maxWidth: 520, margin: "14px auto 0" }}>
            Tell us about your business and we'll get back to you with a plan.
          </p>
        </div>
      </FadeIn>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 40, alignItems: "start" }}>
        <FadeIn>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {CONTACT_INFO.map((contact) => (
              <div
                key={contact.label}
                className="contact-item"
                onClick={() => (contact.href ? undefined : handleCopy(contact))}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: "18px 20px",
                  cursor: contact.href || contact.copyVal ? "pointer" : "default",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: `${contact.color}22`,
                    border: `1px solid ${contact.color}44`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 19,
                    flexShrink: 0,
                  }}
                >
                  {contact.icon}
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "#6b7280" }}>{contact.label}</div>
                  {contact.href ? (
                    <a
                      href={contact.href}
                      style={{ color: "#fff", fontWeight: 700, fontSize: 15, textDecoration: "none" }}
                    >
                      {contact.val}
                    </a>
                  ) : (
                    <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>
                      {copiedLabel === contact.label ? "Copied!" : contact.val}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} />
            <input placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
            <textarea
              placeholder="Your Message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button className="btn-primary" style={{ width: "100%", animation: "none" }} onClick={handleSend}>
              Send Message
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
