import { NAV_LINKS } from "../data/constants";

interface NavbarProps {
  active: string;
  scrolled: boolean;
  onNavLinkClick: (link: string) => void;
  onCtaClick: () => void;
}

export default function Navbar({ active, scrolled, onNavLinkClick, onCtaClick }: NavbarProps) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? "rgba(6,11,24,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
        transition: "all 0.4s",
        padding: "0 5%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 68,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "linear-gradient(135deg,#2F6FED,#8B5CF6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 17,
            fontWeight: 900,
          }}
        >
          S
        </div>
        <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: 0.5 }}>
          SYCS <span style={{ color: "#2F6FED" }}>Soft Technologies</span>
        </span>
      </div>
      <div style={{ display: "flex", gap: 4 }}>
        {NAV_LINKS.map((link) => (
          <span
            key={link}
            className={`nav-link${active === link ? " active" : ""}`}
            onClick={() => onNavLinkClick(link)}
          >
            {link}
          </span>
        ))}
      </div>
      <button
        className="btn-primary"
        style={{ padding: "10px 22px", fontSize: 13, animation: "none" }}
        onClick={onCtaClick}
      >
        Get Started →
      </button>
    </nav>
  );
}
