"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface GooeyTextProps {
  texts: string[];
  morphTime?: number;
  cooldownTime?: number;
  className?: string;
  textClassName?: string;
}

export function GooeyText({
  texts,
  morphTime = 1.5,
  cooldownTime = 2.5,
  className,
  textClassName,
}: GooeyTextProps) {
  const text1Ref = useRef<HTMLSpanElement>(null);
  const text2Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (text1Ref.current) {
        text1Ref.current.textContent = texts[0];
        text1Ref.current.style.filter = "";
        text1Ref.current.style.opacity = "1";
      }
      if (text2Ref.current) {
        text2Ref.current.style.opacity = "0";
      }
      return;
    }

    let textIndex = texts.length - 1;
    let time = new Date();
    let morph = 0;
    let cooldown = cooldownTime;
    let animFrameId: number;

    const text1 = text1Ref.current!;
    const text2 = text2Ref.current!;

    text1.textContent = texts[textIndex % texts.length];
    text2.textContent = texts[(textIndex + 1) % texts.length];

    function doMorph() {
      morph -= cooldown;
      cooldown = 0;
      let fraction = morph / morphTime;
      if (fraction > 1) {
        cooldown = cooldownTime;
        fraction = 1;
      }

      setMorph(fraction);
    }

    function setMorph(fraction: number) {
      const blur2 = Math.min(8 / fraction - 8, 100);
      const blur1 = Math.min(8 / (1 - fraction) - 8, 100);

      text2.style.filter = `blur(${blur2}px)`;
      text2.style.opacity = `${Math.pow(fraction, 0.4) * 100}%`;

      text1.style.filter = `blur(${blur1}px)`;
      text1.style.opacity = `${Math.pow(1 - fraction, 0.4) * 100}%`;

      text1.textContent = texts[textIndex % texts.length];
      text2.textContent = texts[(textIndex + 1) % texts.length];
    }

    function doCooldown() {
      morph = 0;
      text2.style.filter = "";
      text2.style.opacity = "100%";
      text1.style.filter = "";
      text1.style.opacity = "0%";
    }

    function animate() {
      animFrameId = requestAnimationFrame(animate);
      const newTime = new Date();
      const shouldIncrementIndex = cooldown > 0;
      const dt = (newTime.getTime() - time.getTime()) / 1000;
      time = newTime;

      cooldown -= dt;

      if (cooldown <= 0) {
        if (shouldIncrementIndex) {
          textIndex++;
        }
        doMorph();
      } else {
        doCooldown();
      }
    }

    animate();
    return () => cancelAnimationFrame(animFrameId);
  }, [texts, morphTime, cooldownTime]);

  return (
    <div className={cn("relative", className)}>
      {/* SVG gooey filter */}
      <svg
        className="absolute h-0 w-0"
        aria-hidden="true"
        style={{ position: "absolute" }}
      >
        <defs>
          <filter id="threshold">
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 255 -140"
            />
          </filter>
        </defs>
      </svg>

      <div
        className="relative flex items-center justify-center"
        style={{ filter: "url(#threshold)" }}
      >
        <span
          ref={text1Ref}
          className={cn(
            "absolute select-none text-center",
            textClassName
          )}
          aria-hidden="true"
        />
        <span
          ref={text2Ref}
          className={cn(
            "absolute select-none text-center",
            textClassName
          )}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
