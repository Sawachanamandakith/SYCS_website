import { useEffect, useState } from "react";

export interface TerminalLine {
  prompt: "$" | ">";
  text: string;
  tone?: "default" | "success" | "muted";
}

export function useTerminalTyping(lines: TerminalLine[], speed = 32, lineDelay = 450, restartDelay = 2400) {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIdx >= lines.length) {
      const t = setTimeout(() => {
        setLineIdx(0);
        setCharIdx(0);
        setDone(false);
      }, restartDelay);
      return () => clearTimeout(t);
    }

    const current = lines[lineIdx];

    if (charIdx < current.text.length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), speed);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setLineIdx((l) => l + 1);
      setCharIdx(0);
      if (lineIdx === lines.length - 1) setDone(true);
    }, lineDelay);
    return () => clearTimeout(t);
  }, [lineIdx, charIdx, lines, speed, lineDelay, restartDelay]);

  const completedLines = lines.slice(0, lineIdx);
  const currentLine = lineIdx < lines.length ? lines[lineIdx] : null;
  const currentText = currentLine ? currentLine.text.slice(0, charIdx) : "";

  return { completedLines, currentLine, currentText, done };
}
