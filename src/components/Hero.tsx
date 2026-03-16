"use client";

import { useEffect, useRef } from "react";
import { GooeyText } from "@/components/ui/gooey-text-morphing";

const HEADLINE_LINES = [
  { text: "BUILDING YOUR",  gold: false },
  { text: "VISION",         gold: false },
  { text: "INTO REALITY",   gold: true  },
];

const GOOEY_TEXTS = [
  "EXCELLENCE",
  "YOUR VISION",
  "QUALITY",
  "YOUR FUTURE",
  "CRAFTSMANSHIP",
];

export function Hero() {
  const glowRef   = useRef<HTMLDivElement>(null);
  const heroRef   = useRef<HTMLElement>(null);
  const lerpX     = useRef(50);
  const lerpY     = useRef(50);
  const targetX   = useRef(50);
  const targetY   = useRef(50);
  const frameRef  = useRef<number>(0);

  // Cursor glow lerp
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      targetX.current = ((e.clientX - rect.left) / rect.width)  * 100;
      targetY.current = ((e.clientY - rect.top)  / rect.height) * 100;
    };
    hero.addEventListener("mousemove", onMove);

    const loop = () => {
      lerpX.current += (targetX.current - lerpX.current) * 0.08;
      lerpY.current += (targetY.current - lerpY.current) * 0.08;
      if (glowRef.current) {
        glowRef.current.style.left = `${lerpX.current}%`;
        glowRef.current.style.top  = `${lerpY.current}%`;
      }
      frameRef.current = requestAnimationFrame(loop);
    };
    frameRef.current = requestAnimationFrame(loop);

    return () => {
      hero.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  // Letter-drop animation
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const headline = document.querySelector<HTMLHeadingElement>(".hero-headline");
    if (!headline) return;

    // Store accessible text before mutation
    const fullText = Array.from(headline.querySelectorAll(".hl"))
      .map(el => el.textContent)
      .join(" ");
    headline.setAttribute("aria-label", fullText);

    const allLetters: HTMLSpanElement[] = [];

    headline.querySelectorAll<HTMLElement>(".hl").forEach(lineEl => {
      const children = Array.from(lineEl.childNodes);
      lineEl.innerHTML = "";

      children.forEach(node => {
        if (node.nodeType === Node.TEXT_NODE) {
          [...(node.textContent ?? "")].forEach(char => {
            if (char === " ") {
              lineEl.appendChild(document.createTextNode("\u00A0"));
            } else {
              const span = document.createElement("span");
              span.className = "letter";
              span.setAttribute("aria-hidden", "true");
              span.textContent = char;
              lineEl.appendChild(span);
              allLetters.push(span);
            }
          });
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node as HTMLElement;
          const wrapper = el.cloneNode(false) as HTMLElement;
          [...(el.textContent ?? "")].forEach(char => {
            if (char === " ") {
              wrapper.appendChild(document.createTextNode("\u00A0"));
            } else {
              const span = document.createElement("span");
              span.className = "letter";
              span.setAttribute("aria-hidden", "true");
              span.textContent = char;
              wrapper.appendChild(span);
              allLetters.push(span);
            }
          });
          lineEl.appendChild(wrapper);
        }
      });
    });

    const STAGGER      = 44;
    const LINE_PAUSE   = 100;
    const INITIAL_DELAY = 360;

    // Assign stagger delays
    let delay = INITIAL_DELAY;
    let prevLine: HTMLElement | null = null;
    allLetters.forEach(span => {
      const parentLine = span.closest(".hl") as HTMLElement | null;
      if (parentLine && parentLine !== prevLine) {
        if (prevLine !== null) delay += LINE_PAUSE;
        prevLine = parentLine;
      }
      span.style.animationDelay = `${delay}ms`;
      delay += STAGGER;
    });

    requestAnimationFrame(() => {
      allLetters.forEach(l => l.classList.add("play"));
    });
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: "100dvh", paddingTop: "80px", paddingBottom: "80px" }}
      aria-label="Hero — LAG Construction"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(212,168,83,0.18) 1px, transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />
        {/* Cursor glow */}
        <div
          ref={glowRef}
          className="absolute pointer-events-none"
          style={{
            left: "50%",
            top: "50%",
            width: "720px",
            height: "720px",
            transform: "translate(-50%, -50%)",
            background: "radial-gradient(circle, rgba(212,168,83,0.10) 0%, transparent 70%)",
            transition: "opacity 0.3s",
          }}
        />
        {/* Corner vignettes */}
        <div className="absolute inset-0" style={{background:"radial-gradient(ellipse at center, transparent 40%, rgba(8,8,8,0.7) 100%)"}} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 text-center w-full">
        <p
          className="text-[#D4A853] text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-5 font-medium opacity-0 animate-[fadeUp_0.6s_ease_0.1s_both]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          New Construction &amp; Remodeling
        </p>

        <h1
          className="hero-headline mb-4"
          style={{
            fontFamily: "'Barlow Condensed', 'Impact', sans-serif",
            fontSize: "clamp(2.6rem, 11vw, 9rem)",
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: "-0.01em",
            textTransform: "uppercase",
          }}
        >
          <span className="hl block text-white">BUILDING YOUR</span>
          <span className="hl block" style={{ display: "block" }}>
            <span style={{ color: "white" }}>VISION </span>
            <em
              style={{
                fontStyle: "normal",
                color: "#D4A853",
                textShadow: "0 0 60px rgba(212,168,83,0.4)",
              }}
            >
              INTO
            </em>
          </span>
          <span className="hl hl-gold block" style={{ color: "#D4A853", textShadow: "0 0 80px rgba(212,168,83,0.35)" }}>
            REALITY
          </span>
        </h1>

        {/* GooeyText morphing subtitle */}
        <div
          className="mt-4 mb-6 opacity-0 animate-[fadeUp_0.6s_ease_1.8s_both]"
          style={{ height: "48px", position: "relative" }}
          aria-label="Building Excellence, Your Vision, Quality, Your Future, Craftsmanship"
        >
          <GooeyText
            texts={GOOEY_TEXTS}
            morphTime={1.2}
            cooldownTime={2.8}
            className="absolute inset-0"
            textClassName={[
              "font-bold tracking-widest",
              "text-2xl md:text-3xl",
              "text-[#D4A853]/80",
            ].join(" ")}
          />
        </div>

        <p
          className="text-white/60 text-sm md:text-lg max-w-xl mx-auto mb-8 leading-relaxed opacity-0 animate-[fadeUp_0.6s_ease_2.0s_both]"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Premium residential and commercial construction in the greater metro area.
          Built to last — delivered on time.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center opacity-0 animate-[fadeUp_0.6s_ease_2.2s_both]">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#D4A853] text-[#080808] font-bold text-sm tracking-widest uppercase rounded hover:bg-[#e0b96a] active:scale-95 transition-all cursor-pointer"
          >
            Get Free Quote
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-white/20 text-white font-semibold text-sm tracking-widest uppercase rounded hover:border-[#D4A853]/40 hover:text-[#D4A853] active:scale-95 transition-all cursor-pointer"
          >
            Our Services
          </a>
        </div>
      </div>

      {/* Scroll indicator — positioned relative to section, outside content div */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0 animate-[fadeUp_0.6s_ease_2.8s_both] hidden sm:flex">
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#D4A853]/40 to-transparent" />
      </div>
    </section>
  );
}
