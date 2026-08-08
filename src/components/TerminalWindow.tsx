import { useTerminalTyping, type TerminalLine } from "../hooks/useTerminalTyping";

const DEPLOY_LOG: TerminalLine[] = [
  { prompt: "$", text: "sycs deploy --system=pos" },
  { prompt: ">", text: "Initializing Inventory & POS module..." },
  { prompt: ">", text: "Connecting database... OK", tone: "success" },
  { prompt: "$", text: "sycs deploy --system=erp" },
  { prompt: ">", text: "Syncing Finance, HR, Procurement..." },
  { prompt: ">", text: "ERP System... OK", tone: "success" },
  { prompt: "$", text: "sycs deploy --system=ecommerce" },
  { prompt: ">", text: "Building storefront & payments..." },
  { prompt: ">", text: "E-Commerce System... OK", tone: "success" },
  { prompt: "$", text: "sycs status --all" },
  { prompt: ">", text: "All systems live and running", tone: "success" },
];

function toneColor(tone?: TerminalLine["tone"]) {
  if (tone === "success") return "#3DDC8A";
  if (tone === "muted") return "#6b7280";
  return "#c7d2e0";
}

export default function TerminalWindow() {
  const { completedLines, currentLine, currentText } = useTerminalTyping(DEPLOY_LOG);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 460,
        borderRadius: 16,
        overflow: "hidden",
        background: "rgba(10,16,30,0.85)",
        border: "1px solid rgba(47,111,237,0.35)",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 60px rgba(47,111,237,0.15)",
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "12px 16px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(255,255,255,0.03)",
        }}
      >
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
          <span key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />
        ))}
        <span style={{ marginLeft: 10, fontSize: 12, color: "#6b7280", fontFamily: "monospace" }}>
          sycs@terminal
        </span>
      </div>
      <div
        style={{
          padding: "20px 22px",
          minHeight: 260,
          fontFamily: "'Fira Code', 'Consolas', monospace",
          fontSize: 13.5,
          lineHeight: 1.9,
        }}
      >
        {completedLines.map((line, i) => (
          <div key={i}>
            <span style={{ color: line.prompt === "$" ? "#2F6FED" : "#00C2FF", marginRight: 8 }}>
              {line.prompt}
            </span>
            <span style={{ color: toneColor(line.tone) }}>{line.text}</span>
          </div>
        ))}
        {currentLine && (
          <div>
            <span style={{ color: currentLine.prompt === "$" ? "#2F6FED" : "#00C2FF", marginRight: 8 }}>
              {currentLine.prompt}
            </span>
            <span style={{ color: toneColor(currentLine.tone) }}>{currentText}</span>
            <span style={{ color: "#00C2FF", animation: "blink 1s infinite" }}>▍</span>
          </div>
        )}
      </div>
    </div>
  );
}
