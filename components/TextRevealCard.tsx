"use client";

import { useState, type ReactNode } from "react";

export default function TextRevealCard({ text, revealText }: { text: ReactNode; revealText: ReactNode }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <button
      type="button"
      className="text-reveal"
      aria-pressed={revealed}
      aria-label="You know the business — reveal I know the chemistry"
      onClick={() => setRevealed((value) => !value)}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const progress = Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100));
        event.currentTarget.style.setProperty("--reveal", `${progress}%`);
      }}
      onPointerLeave={(event) => event.currentTarget.style.removeProperty("--reveal")}
    >
      <span className="text-reveal__base">{text}</span>
      <span className="text-reveal__alternate" aria-hidden="true">{revealText}</span>
    </button>
  );
}
