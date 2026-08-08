import { useEffect, useState } from "react";

export function useTypewriter(words: string[], speed = 90, pause = 1800) {
  const [text, setText] = useState("");
  const [wIdx, setWIdx] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const current = words[wIdx];

    if (typing) {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), speed);
      } else {
        timeout = setTimeout(() => setTyping(false), pause);
      }
    } else if (text.length > 0) {
      timeout = setTimeout(() => setText(text.slice(0, -1)), speed / 2);
    } else {
      setWIdx((w) => (w + 1) % words.length);
      setTyping(true);
    }

    return () => clearTimeout(timeout);
  }, [text, typing, wIdx, words, speed, pause]);

  return text;
}
