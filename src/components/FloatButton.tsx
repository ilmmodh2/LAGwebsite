"use client";

import { useEffect, useState } from "react";

export function FloatButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="#contact"
      aria-label="Get a free quote"
      className={[
        "fixed bottom-6 right-6 z-40",
        "flex items-center gap-2 px-5 py-3",
        "bg-[#D4A853] text-[#080808] text-xs font-bold tracking-widest uppercase rounded-full",
        "shadow-[0_4px_24px_rgba(212,168,83,0.35)]",
        "hover:bg-[#e0b96a] active:scale-95 cursor-pointer",
        "transition-all duration-300",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none",
      ].join(" ")}
    >
      <svg viewBox="0 0 16 16" fill="none" width="14" height="14" aria-hidden="true">
        <path d="M13 2H3a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h8l3 3V3a1 1 0 0 0-1-1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
      Free Quote
    </a>
  );
}
