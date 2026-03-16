const PHOTOS = [
  {
    id: 1,
    label: "Modern Kitchen Remodel",
    gradient: "linear-gradient(135deg, #1a1208 0%, #2d1f0a 40%, #1a1208 100%)",
    size: "large",
  },
  {
    id: 2,
    label: "Custom Home Build",
    gradient: "linear-gradient(135deg, #0a0f1a 0%, #0f1e2d 40%, #0a1218 100%)",
    size: "small",
  },
  {
    id: 3,
    label: "Bathroom Renovation",
    gradient: "linear-gradient(135deg, #100a1a 0%, #1e0f2d 40%, #120a18 100%)",
    size: "small",
  },
  {
    id: 4,
    label: "Commercial Office Build",
    gradient: "linear-gradient(135deg, #0a1208 0%, #182d10 40%, #0a1a0c 100%)",
    size: "small",
  },
  {
    id: 5,
    label: "Outdoor Living Space",
    gradient: "linear-gradient(135deg, #1a0a08 0%, #2d1208 40%, #1a0e0a 100%)",
    size: "large",
  },
  {
    id: 6,
    label: "Basement Finishing",
    gradient: "linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 40%, #111111 100%)",
    size: "small",
  },
];

const CameraIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" width="40" height="40" aria-hidden="true">
    <path d="M6 36V18a2 2 0 0 1 2-2h4l3-4h18l3 4h4a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" stroke="#D4A853" strokeWidth="1.5" strokeLinejoin="round"/>
    <circle cx="24" cy="27" r="6" stroke="#D4A853" strokeWidth="1.5"/>
    <circle cx="24" cy="27" r="2" fill="#D4A853" opacity="0.4"/>
    <path d="M38 20h2" stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export function Gallery() {
  return (
    <section id="gallery" className="py-16 md:py-28 bg-[#080808]" aria-labelledby="gallery-heading">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <p className="text-[#D4A853] text-xs tracking-[0.3em] uppercase mb-4">Our Work</p>
          <h2
            id="gallery-heading"
            className="text-4xl md:text-6xl font-black text-white uppercase"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "-0.01em" }}
          >
            Project <span className="text-[#D4A853]">Gallery</span>
          </h2>
          <p className="text-white/40 mt-4 text-sm">
            Photography coming soon — projects in progress
          </p>
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 auto-rows-[180px] sm:auto-rows-[220px] md:auto-rows-[260px] gap-3 md:gap-4">
          {PHOTOS.map((photo, i) => {
            const isFeature = i === 0 || i === 4;
            return (
              <div
                key={photo.id}
                className={[
                  "relative rounded-xl md:rounded-2xl overflow-hidden border border-white/[0.06] group",
                  isFeature ? "sm:col-span-2 md:col-span-2 md:row-span-2" : "",
                ].join(" ")}
                role="img"
                aria-label={photo.label}
              >
                <div
                  className="absolute inset-0"
                  style={{ background: photo.gradient }}
                />

                {/* Grid lines overlay */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: "linear-gradient(rgba(212,168,83,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,168,83,0.3) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <CameraIcon />
                  <div className="text-center">
                    <p className="text-[#D4A853]/70 text-xs tracking-widest uppercase mb-1">Coming Soon</p>
                    <p className="text-white/50 text-sm font-medium">{photo.label}</p>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#D4A853]/[0.04] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 border border-[#D4A853]/0 group-hover:border-[#D4A853]/15 rounded-2xl transition-colors duration-300" />
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 border border-[#D4A853]/30 text-[#D4A853] text-sm font-semibold tracking-widest uppercase rounded hover:bg-[#D4A853]/10 transition-colors cursor-pointer"
          >
            Discuss Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
