const REVIEWS = [
  {
    name: "Michael R.",
    role: "Homeowner",
    rating: 5,
    text: "LAG built our custom home from the ground up. The attention to detail was incredible — they delivered on time and under budget. Highly recommend.",
    project: "Custom Home Build",
    initial: "M",
  },
  {
    name: "Sarah T.",
    role: "Business Owner",
    rating: 5,
    text: "Our commercial renovation came out stunning. The team was professional, communicated every step, and the quality of work speaks for itself.",
    project: "Commercial Renovation",
    initial: "S",
  },
  {
    name: "David K.",
    role: "Homeowner",
    rating: 5,
    text: "Kitchen and master bath remodel exceeded every expectation. The craftsmanship is top-notch and they left the place spotless.",
    project: "Kitchen & Bath Remodel",
    initial: "D",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`} role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path
            d="M8 1.5l1.5 3 3.5.5-2.5 2.5.5 3.5L8 9.5l-3 1.5.5-3.5L3 5l3.5-.5L8 1.5z"
            fill={i < count ? "#D4A853" : "rgba(212,168,83,0.2)"}
          />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-28 bg-[#080808]" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <p className="text-[#D4A853] text-xs tracking-[0.3em] uppercase mb-4">Client Reviews</p>
          <h2
            id="testimonials-heading"
            className="text-4xl md:text-6xl font-black text-white uppercase"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "-0.01em" }}
          >
            What Clients <span className="text-[#D4A853]">Say</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {REVIEWS.map(review => (
            <article
              key={review.name}
              className="group bg-[#111111] border border-white/[0.06] rounded-2xl p-6 md:p-8 hover:border-[#D4A853]/20 transition-colors duration-300"
              aria-label={`Review by ${review.name}`}
            >
              {/* Quote mark */}
              <div className="text-[#D4A853]/20 text-6xl leading-none font-serif mb-4 select-none" aria-hidden="true">&ldquo;</div>

              <p className="text-white/70 text-sm leading-relaxed mb-6">{review.text}</p>

              <StarRating count={review.rating} />

              <div className="mt-6 pt-6 border-t border-white/[0.06] flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full bg-[#D4A853]/15 border border-[#D4A853]/25 flex items-center justify-center text-[#D4A853] font-bold text-sm flex-shrink-0"
                  aria-hidden="true"
                >
                  {review.initial}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{review.name}</p>
                  <p className="text-white/40 text-xs">{review.role} · {review.project}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
