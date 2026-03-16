const SERVICES = [
  {
    title: "New Construction",
    description:
      "From foundation to finish, we build your dream home or commercial space with precision and quality craftsmanship.",
    items: [
      "Custom Home Building",
      "Commercial Construction",
      "Multi-Family Developments",
      "Foundation & Framing",
      "Electrical & Plumbing Rough-In",
      "Interior Finishing",
    ],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="48" height="48" aria-hidden="true">
        <path d="M6 40h36M10 40V20L24 8l14 12v20" stroke="#D4A853" strokeWidth="2" strokeLinejoin="round"/>
        <rect x="18" y="28" width="12" height="12" rx="1" stroke="#D4A853" strokeWidth="2"/>
        <path d="M18 20h3M27 20h3M18 24h3M27 24h3" stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Remodeling",
    description:
      "Transform your existing space with expert remodeling services that increase value and improve your quality of life.",
    items: [
      "Kitchen Remodels",
      "Bathroom Renovation",
      "Room Additions",
      "Basement Finishing",
      "Exterior Updates",
      "Full Home Renovation",
    ],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="48" height="48" aria-hidden="true">
        <path d="M8 40h32" stroke="#D4A853" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 40V18h24v22" stroke="#D4A853" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M8 18l16-10 16 10" stroke="#D4A853" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M20 40v-8h8v8" stroke="#D4A853" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M16 24h4M28 24h4M16 30h4M28 30h4" stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M30 12l4-4m0 0l2 2-6 6-2-2 2-2z" stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="py-16 md:py-28 bg-[#080808]" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <p className="text-[#D4A853] text-xs tracking-[0.3em] uppercase mb-4">What We Do</p>
          <h2
            id="services-heading"
            className="text-4xl md:text-6xl font-black text-white uppercase"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "-0.01em" }}
          >
            Our <span className="text-[#D4A853]">Services</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {SERVICES.map(service => (
            <div
              key={service.title}
              className="group relative bg-[#111111] border border-white/[0.06] rounded-2xl p-6 md:p-10 hover:border-[#D4A853]/20 transition-all duration-300 overflow-hidden"
            >
              {/* Gold corner accent */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                   style={{background:"radial-gradient(circle at top right, rgba(212,168,83,0.08), transparent 70%)"}} />

              <div className="mb-6">{service.icon}</div>

              <h3
                className="text-2xl md:text-3xl font-bold text-white mb-4"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {service.title}
              </h3>

              <p className="text-white/50 leading-relaxed mb-8 text-sm md:text-base">
                {service.description}
              </p>

              <ul className="grid grid-cols-2 gap-2 mb-8" aria-label={`${service.title} services`}>
                {service.items.map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white/70">
                    <span className="w-1 h-1 rounded-full bg-[#D4A853] flex-shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-[#D4A853] text-sm font-semibold tracking-wide hover:gap-4 transition-all cursor-pointer"
                aria-label={`Learn more about ${service.title}`}
              >
                Get a Quote
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
