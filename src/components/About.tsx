const VALUES = [
  { label: "Quality First",     desc: "Premium materials, zero shortcuts — every time." },
  { label: "On-Time Delivery",  desc: "We respect your schedule and honor our commitments." },
  { label: "Transparent Pricing", desc: "No hidden fees. Clear quotes before we break ground." },
  { label: "Licensed & Insured", desc: "Fully licensed, bonded, and insured for your protection." },
];

function BlueprintArt() {
  return (
    <div
      className="relative w-full aspect-square max-w-sm mx-auto rounded-2xl overflow-hidden border border-[#D4A853]/15 bg-[#0a0e16]"
      aria-hidden="true"
    >
      {/* Blueprint grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "linear-gradient(rgba(100,150,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(100,150,255,0.4) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />
      {/* House outline */}
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 w-full h-full p-8"
        fill="none"
      >
        {/* Walls */}
        <rect x="30" y="100" width="140" height="80" stroke="rgba(100,150,255,0.6)" strokeWidth="1.5" strokeDasharray="4 2"/>
        {/* Roof */}
        <path d="M20 100 L100 30 L180 100" stroke="rgba(100,150,255,0.6)" strokeWidth="1.5" strokeDasharray="4 2"/>
        {/* Door */}
        <rect x="85" y="140" width="30" height="40" stroke="rgba(212,168,83,0.7)" strokeWidth="1.5"/>
        {/* Windows */}
        <rect x="40" y="115" width="35" height="30" stroke="rgba(100,150,255,0.5)" strokeWidth="1" strokeDasharray="3 2"/>
        <line x1="40" y1="130" x2="75" y2="130" stroke="rgba(100,150,255,0.4)" strokeWidth="0.75"/>
        <line x1="57.5" y1="115" x2="57.5" y2="145" stroke="rgba(100,150,255,0.4)" strokeWidth="0.75"/>
        <rect x="125" y="115" width="35" height="30" stroke="rgba(100,150,255,0.5)" strokeWidth="1" strokeDasharray="3 2"/>
        <line x1="125" y1="130" x2="160" y2="130" stroke="rgba(100,150,255,0.4)" strokeWidth="0.75"/>
        <line x1="142.5" y1="115" x2="142.5" y2="145" stroke="rgba(100,150,255,0.4)" strokeWidth="0.75"/>
        {/* Dimensions */}
        <line x1="20" y1="190" x2="180" y2="190" stroke="rgba(212,168,83,0.4)" strokeWidth="0.75" markerStart="url(#arrow)" markerEnd="url(#arrow)"/>
        <text x="100" y="200" textAnchor="middle" fill="rgba(212,168,83,0.6)" fontSize="8" fontFamily="monospace">2,400 sq ft</text>
        {/* Gold accent dot */}
        <circle cx="100" cy="30" r="3" fill="#D4A853" opacity="0.8"/>
      </svg>
      {/* Corner badge */}
      <div className="absolute top-3 left-3 text-[rgba(100,150,255,0.5)] text-[9px] font-mono tracking-widest">
        LAG-2024-RESIDENTIAL
      </div>
      <div className="absolute bottom-3 right-3 text-[#D4A853]/40 text-[9px] font-mono">
        REV 3.1
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-16 md:py-28 bg-[#0c0c0c]" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Blueprint visual */}
          <div className="max-w-xs mx-auto w-full md:max-w-none">
            <BlueprintArt />
          </div>

          {/* Copy */}
          <div>
            <p className="text-[#D4A853] text-xs tracking-[0.3em] uppercase mb-4">Our Story</p>
            <h2
              id="about-heading"
              className="text-4xl md:text-6xl font-black text-white uppercase mb-6"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "-0.01em" }}
            >
              Built on <span className="text-[#D4A853]">Trust</span>
            </h2>

            <p className="text-white/60 leading-relaxed mb-4 text-sm md:text-base">
              LAG Construction was founded with one simple belief: every client deserves a builder
              they can trust. For over 15 years, we&apos;ve delivered exceptional residential and
              commercial construction throughout the metro area.
            </p>
            <p className="text-white/60 leading-relaxed mb-10 text-sm md:text-base">
              Our team of licensed craftsmen combines decades of hands-on experience with modern
              techniques to create spaces that exceed expectations — on time and within budget.
            </p>

            {/* Values */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10" aria-label="Our values">
              {VALUES.map(v => (
                <li key={v.label} className="flex gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full border border-[#D4A853]/40 flex-shrink-0 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4A853]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold mb-0.5">{v.label}</p>
                    <p className="text-white/40 text-xs">{v.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* License badge */}
            <div className="inline-flex items-center gap-3 px-4 py-3 border border-[#D4A853]/20 rounded-lg bg-[#D4A853]/5">
              <svg viewBox="0 0 24 24" fill="none" width="20" height="20" aria-hidden="true">
                <path d="M12 2l2.4 4.8 5.6.8-4 3.9.9 5.5L12 14.5l-4.9 2.5.9-5.5-4-3.9 5.6-.8L12 2z" stroke="#D4A853" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
              <div>
                <p className="text-[#D4A853] text-xs font-bold tracking-widest uppercase">Licensed &amp; Insured</p>
                <p className="text-white/40 text-[10px]">License #: LIC-000000 · State Certified</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
