"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#home",         label: "Home" },
  { href: "#services",     label: "Services" },
  { href: "#process",      label: "Process" },
  { href: "#gallery",      label: "Gallery" },
  { href: "#about",        label: "About" },
  { href: "#contact",      label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState("#home");
  const [open, setOpen]         = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // IntersectionObserver for active link
  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  // Close menu on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <nav
      ref={navRef}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#080808]/95 backdrop-blur-md border-b border-white/[0.06] py-3"
          : "bg-transparent py-5"
      )}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group" aria-label="LAG Construction — go to top">
          <div className="w-10 h-10 rounded border border-[#D4A853]/40 flex items-center justify-center bg-[#D4A853]/10 group-hover:bg-[#D4A853]/20 transition-colors">
            <span className="text-[#D4A853] font-bold text-sm tracking-widest" style={{fontFamily:"'Barlow Condensed',sans-serif"}}>LAG</span>
          </div>
          <span className="text-white font-semibold text-sm tracking-wide hidden sm:block" style={{fontFamily:"'Barlow Condensed',sans-serif"}}>
            LAG <span className="text-[#D4A853]">CONSTRUCTION</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1" role="list">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "page" : undefined}
                className={cn(
                  "px-4 py-2 text-sm tracking-wide rounded transition-colors relative",
                  active === link.href
                    ? "text-[#D4A853]"
                    : "text-white/70 hover:text-white"
                )}
              >
                {link.label}
                {active === link.href && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#D4A853]" />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4A853] text-[#080808] text-sm font-bold tracking-wide rounded hover:bg-[#e0b96a] active:scale-95 transition-all cursor-pointer"
        >
          Get a Quote
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="lg:hidden w-10 h-10 flex flex-col justify-center items-center gap-1.5 cursor-pointer"
        >
          <span className={cn("block w-6 h-0.5 bg-white transition-all", open && "rotate-45 translate-y-2")} />
          <span className={cn("block w-6 h-0.5 bg-white transition-all", open && "opacity-0")} />
          <span className={cn("block w-6 h-0.5 bg-white transition-all", open && "-rotate-45 -translate-y-2")} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-300",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <ul className="px-6 pb-4 pt-2 flex flex-col gap-1 border-t border-white/[0.06]" role="list">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active === link.href ? "page" : undefined}
                className={cn(
                  "block px-4 py-3 text-sm rounded transition-colors",
                  active === link.href
                    ? "text-[#D4A853] bg-[#D4A853]/10"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block text-center px-4 py-3 bg-[#D4A853] text-[#080808] text-sm font-bold rounded cursor-pointer"
            >
              Get a Quote
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
