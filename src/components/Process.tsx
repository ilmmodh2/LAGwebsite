const STEPS = [
  {
    number: "01",
    title: "Consult",
    description: "We meet to understand your goals, budget, and timeline. No obligation, no pressure.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="32" height="32" aria-hidden="true">
        <path d="M16 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" stroke="#D4A853" strokeWidth="1.5"/>
        <path d="M4 28c0-6.627 5.373-10 12-10s12 3.373 12 10" stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "02",
    title: "Design",
    description: "Our team creates detailed plans and 3D renders so you can visualize the finished project.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="32" height="32" aria-hidden="true">
        <rect x="4" y="4" width="24" height="24" rx="2" stroke="#D4A853" strokeWidth="1.5"/>
        <path d="M4 12h24M12 4v24" stroke="#D4A853" strokeWidth="1.5"/>
        <path d="M16 16l4 4M16 16l-2-2" stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Build",
    description: "Skilled craftsmen bring your project to life with quality materials and expert execution.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="32" height="32" aria-hidden="true">
        <path d="M8 28V16L16 6l8 10v12" stroke="#D4A853" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M12 28v-6h8v6" stroke="#D4A853" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M4 28h24" stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    number: "04",
    title: "Deliver",
    description: "Final walkthrough, quality check, and handoff. We don't leave until you're 100% satisfied.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="32" height="32" aria-hidden="true">
        <path d="M6 16l6 6 14-14" stroke="#D4A853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export function Process() {
  return (
    <section id="process" className="py-16 md:py-28 bg-[#0c0c0c]" aria-labelledby="process-heading">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <p className="text-[#D4A853] text-xs tracking-[0.3em] uppercase mb-4">How We Work</p>
          <h2
            id="process-heading"
            className="text-4xl md:text-6xl font-black text-white uppercase"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "-0.01em" }}
          >
            Our <span className="text-[#D4A853]">Process</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-[calc(12.5%+1rem)] right-[calc(12.5%+1rem)] h-px bg-gradient-to-r from-transparent via-[#D4A853]/20 to-transparent" aria-hidden="true" />

          <ol className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4" role="list">
            {STEPS.map((step, i) => (
              <li key={step.number} className="relative flex flex-col items-center text-center">
                {/* Step circle */}
                <div
                  className="relative z-10 w-24 h-24 rounded-2xl border border-[#D4A853]/20 bg-[#111111] flex items-center justify-center mb-6 group hover:border-[#D4A853]/50 hover:bg-[#D4A853]/5 transition-all duration-300"
                  aria-hidden="true"
                >
                  {step.icon}
                  <span
                    className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-[#D4A853] text-[#080808] text-xs font-black flex items-center justify-center"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {i + 1}
                  </span>
                </div>

                <h3
                  className="text-xl font-bold text-white mb-3"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {step.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed max-w-[220px]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
