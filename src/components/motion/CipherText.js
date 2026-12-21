import React, { useEffect, useState } from "react";

const GLYPHS = "<>{}[]/\\*01#$%@";

/**
 * CipherText Decode Reveal
 * Decodes cycling role titles through subtle code glyphs rather than a generic typing cursor.
 */
function CipherText({ items, intervalMs = 3000, className, style }) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState(items[0] || "");

  useEffect(() => {
    const target = items[index] || "";
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplay(target);
      const timer = setTimeout(
        () => setIndex((prev) => (prev + 1) % items.length),
        intervalMs
      );
      return () => clearTimeout(timer);
    }

    let frame = 0;
    const totalFrames = target.length * 2 + 6;
    const scramble = setInterval(() => {
      frame += 1;
      const resolvedCount = Math.floor(frame / 2);
      const out = target
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "|" || char === "&") return char;
          if (idx < resolvedCount) return char;
          return GLYPHS[(idx + frame * 3) % GLYPHS.length];
        })
        .join("");

      setDisplay(out);

      if (frame >= totalFrames) {
        setDisplay(target);
        clearInterval(scramble);
      }
    }, 28);

    const nextTimer = setTimeout(
      () => setIndex((prev) => (prev + 1) % items.length),
      intervalMs
    );

    return () => {
      clearInterval(scramble);
      clearTimeout(nextTimer);
    };
  }, [index, items, intervalMs]);

  return (
    <span className={className} style={style}>
      {display}
    </span>
  );
}

export default CipherText;
