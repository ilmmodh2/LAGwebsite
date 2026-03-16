"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 15,  suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 100, suffix: "%", label: "Client Satisfaction" },
  { value: 50,  suffix: "+", label: "Expert Team Members" },
];

function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) { setCount(target); return; }

    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatItem({ stat, inView }: { stat: typeof STATS[0]; inView: boolean }) {
  const count = useCountUp(stat.value, 1800, inView);
  return (
    <div className="text-center px-4 py-6 md:py-8">
      <div
        className="text-4xl md:text-6xl font-black text-[#D4A853] mb-1.5 tabular-nums"
        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
        aria-label={`${stat.value}${stat.suffix} ${stat.label}`}
      >
        {count}{stat.suffix}
      </div>
      <div className="text-white/50 text-sm tracking-widest uppercase">{stat.label}</div>
    </div>
  );
}

export function Stats() {
  const ref    = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-0 border-y border-white/[0.06] bg-[#0c0c0c]"
      aria-label="Company statistics"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/[0.06]">
          {STATS.map(stat => (
            <StatItem key={stat.label} stat={stat} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
