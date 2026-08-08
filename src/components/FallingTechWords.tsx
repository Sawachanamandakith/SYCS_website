import type { CSSProperties } from "react";

// Technology keywords relevant to a software company like SYCS Soft.
const TECH_WORDS = [
  "AI",
  "Cloud",
  "API",
  "ERP",
  "SaaS",
  "DevOps",
  "React",
  "Node.js",
  "SQL",
  "Security",
  "Automation",
  "Analytics",
];

const PALETTE = ["#2F6FED", "#6D28D9", "#A855F7", "#FFB020", "#00C2FF", "#3DDC8A"];

interface FallingWord {
  word: string;
  color: string;
  left: number;
  fontSize: number;
  duration: number;
  delay: number;
  drift: number;
}

const FALLING_WORDS: FallingWord[] = TECH_WORDS.map((word, i) => ({
  word,
  color: PALETTE[i % PALETTE.length],
  left: (i * 8.3 + (i % 3) * 11) % 96,
  fontSize: 13 + ((i * 5) % 6),
  duration: 11 + ((i * 5) % 9),
  delay: (i * 1.6) % 13,
  drift: (i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 8),
}));

export default function FallingTechWords() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {FALLING_WORDS.map((item, i) => (
        <span
          key={i}
          style={
            {
              position: "absolute",
              top: -60,
              left: `${item.left}%`,
              whiteSpace: "nowrap",
              padding: "6px 14px",
              borderRadius: 20,
              fontFamily: "'Fira Code', 'Consolas', monospace",
              fontSize: item.fontSize,
              fontWeight: 700,
              letterSpacing: 0.5,
              color: item.color,
              background: `${item.color}1c`,
              border: `1px solid ${item.color}40`,
              backdropFilter: "blur(2px)",
              opacity: 0,
              "--drift": `${item.drift}px`,
              animation: `iconFall ${item.duration}s linear ${item.delay}s infinite`,
            } as CSSProperties
          }
        >
          {item.word}
        </span>
      ))}
    </div>
  );
}