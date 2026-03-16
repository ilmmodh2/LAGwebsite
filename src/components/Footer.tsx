const QUICK_LINKS = [
  { label: "Home",         href: "#home" },
  { label: "Services",     href: "#services" },
  { label: "Process",      href: "#process" },
  { label: "Gallery",      href: "#gallery" },
  { label: "About",        href: "#about" },
  { label: "Contact",      href: "#contact" },
];

const SERVICE_LINKS = [
  "New Construction",
  "Remodeling",
  "Kitchen Renovations",
  "Bathroom Remodels",
  "Commercial Projects",
  "Room Additions",
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] border-t border-white/[0.06]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-12 md:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded border border-[#D4A853]/40 flex items-center justify-center bg-[#D4A853]/10">
                <span className="text-[#D4A853] font-bold text-sm tracking-widest" style={{fontFamily:"'Barlow Condensed',sans-serif"}}>LAG</span>
              </div>
              <span className="text-white font-semibold text-sm tracking-wide" style={{fontFamily:"'Barlow Condensed',sans-serif"}}>
                LAG <span className="text-[#D4A853]">CONSTRUCTION</span>
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Premium residential and commercial construction. Built to last — delivered on time.
            </p>
            <div className="flex gap-3">
              {/* Social placeholders */}
              {["facebook", "instagram", "linkedin"].map(social => (
                <a
                  key={social}
                  href="#"
                  aria-label={`LAG Construction on ${social}`}
                  className="w-9 h-9 rounded-lg border border-white/[0.08] flex items-center justify-center text-white/30 hover:border-[#D4A853]/30 hover:text-[#D4A853] transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <circle cx="8" cy="8" r="6" fillOpacity="0.2"/>
                    <circle cx="8" cy="8" r="2" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white text-xs tracking-[0.2em] uppercase font-semibold mb-5">Quick Links</h3>
            <ul className="flex flex-col gap-3" role="list">
              {QUICK_LINKS.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/40 text-sm hover:text-[#D4A853] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white text-xs tracking-[0.2em] uppercase font-semibold mb-5">Services</h3>
            <ul className="flex flex-col gap-3" role="list">
              {SERVICE_LINKS.map(s => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-white/40 text-sm hover:text-[#D4A853] transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-xs tracking-[0.2em] uppercase font-semibold mb-5">Contact</h3>
            <ul className="flex flex-col gap-4" role="list">
              <li>
                <p className="text-white/30 text-[10px] tracking-widest uppercase mb-0.5">Phone</p>
                <a href="tel:+15550000000" className="text-white/60 text-sm hover:text-[#D4A853] transition-colors">
                  (555) 000-0000
                </a>
              </li>
              <li>
                <p className="text-white/30 text-[10px] tracking-widest uppercase mb-0.5">Email</p>
                <a href="mailto:info@lagconstruction.com" className="text-white/60 text-sm hover:text-[#D4A853] transition-colors">
                  info@lagconstruction.com
                </a>
              </li>
              <li>
                <p className="text-white/30 text-[10px] tracking-widest uppercase mb-0.5">Hours</p>
                <p className="text-white/60 text-sm">Mon–Fri 7am–6pm</p>
                <p className="text-white/60 text-sm">Sat 8am–2pm</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            &copy; {year} LAG Construction. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map(item => (
              <a key={item} href="#" className="text-white/25 text-xs hover:text-white/50 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
