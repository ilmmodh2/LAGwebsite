"use client";

import { useState, useId } from "react";

const PROJECT_TYPES = [
  "Select project type",
  "New Home Construction",
  "Commercial Construction",
  "Kitchen Remodel",
  "Bathroom Renovation",
  "Room Addition",
  "Basement Finishing",
  "Full Home Renovation",
  "Other",
];

const TIMELINES = [
  "Select timeline",
  "ASAP / Flexible",
  "Within 3 months",
  "3–6 months",
  "6–12 months",
  "Planning for next year",
];

export function Contact() {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "", phone: "", email: "", project: "", timeline: "", message: "",
  });

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim())    errs.name    = "Name is required.";
    if (!form.email.trim())   errs.email   = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email address.";
    if (form.project === "" || form.project === "Select project type") errs.project = "Please select a project type.";
    if (!form.message.trim()) errs.message = "Please describe your project.";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // Focus first error field
      const first = Object.keys(errs)[0];
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    // Simulate async submit
    setTimeout(() => setStatus("sent"), 1600);
  };

  const field = (key: keyof typeof form) => ({
    id: `${id}-${key}`,
    value: form[key],
    "aria-describedby": errors[key] ? `${id}-${key}-err` : undefined,
    "aria-invalid": errors[key] ? ("true" as const) : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm(f => ({ ...f, [key]: e.target.value }));
      if (errors[key]) setErrors(prev => { const n = { ...prev }; delete n[key]; return n; });
    },
  });

  const inputClass = (key: keyof typeof form) =>
    [
      "w-full px-4 py-3 min-h-[44px] rounded-lg bg-white/[0.04] border text-white text-sm placeholder:text-white/25",
      "focus:outline-none focus:ring-2 focus:ring-[#D4A853]/60 transition-colors",
      errors[key] ? "border-red-500/60" : "border-white/[0.08] hover:border-white/15",
    ].join(" ");

  return (
    <section id="contact" className="py-16 md:py-28 bg-[#0c0c0c]" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <p className="text-[#D4A853] text-xs tracking-[0.3em] uppercase mb-4">Start Your Project</p>
          <h2
            id="contact-heading"
            className="text-4xl md:text-6xl font-black text-white uppercase"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "-0.01em" }}
          >
            Get In <span className="text-[#D4A853]">Touch</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-6 md:gap-12">
          {/* Form */}
          <div className="bg-[#111111] border border-white/[0.06] rounded-2xl p-6 md:p-10">
            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                <div className="w-16 h-16 rounded-full bg-[#D4A853]/15 border border-[#D4A853]/30 flex items-center justify-center mb-2">
                  <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden="true">
                    <path d="M5 12l5 5 9-9" stroke="#D4A853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white" style={{fontFamily:"'Barlow Condensed',sans-serif"}}>Message Received!</h3>
                <p className="text-white/50 text-sm max-w-xs">
                  Thank you for reaching out. We&apos;ll review your project details and get back to you within 1–2 business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-label="Project inquiry form">
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  {/* Name */}
                  <div>
                    <label htmlFor={`${id}-name`} className="block text-white/70 text-xs tracking-wide mb-1.5">
                      Full Name <span className="text-[#D4A853]" aria-label="required">*</span>
                    </label>
                    <input
                      type="text"
                      autoComplete="name"
                      placeholder="John Smith"
                      className={inputClass("name")}
                      {...field("name")}
                      required
                    />
                    {errors.name && (
                      <p id={`${id}-name-err`} role="alert" className="text-red-400 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>
                  {/* Phone */}
                  <div>
                    <label htmlFor={`${id}-phone`} className="block text-white/70 text-xs tracking-wide mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      autoComplete="tel"
                      placeholder="(555) 000-0000"
                      className={inputClass("phone")}
                      {...field("phone")}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="mb-4">
                  <label htmlFor={`${id}-email`} className="block text-white/70 text-xs tracking-wide mb-1.5">
                    Email Address <span className="text-[#D4A853]" aria-label="required">*</span>
                  </label>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="john@example.com"
                    className={inputClass("email")}
                    {...field("email")}
                    required
                  />
                  {errors.email && (
                    <p id={`${id}-email-err`} role="alert" className="text-red-400 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  {/* Project type */}
                  <div>
                    <label htmlFor={`${id}-project`} className="block text-white/70 text-xs tracking-wide mb-1.5">
                      Project Type <span className="text-[#D4A853]" aria-label="required">*</span>
                    </label>
                    <select
                      className={[inputClass("project"), "cursor-pointer"].join(" ")}
                      {...field("project")}
                      required
                    >
                      {PROJECT_TYPES.map(t => <option key={t} value={t === "Select project type" ? "" : t}>{t}</option>)}
                    </select>
                    {errors.project && (
                      <p id={`${id}-project-err`} role="alert" className="text-red-400 text-xs mt-1">{errors.project}</p>
                    )}
                  </div>
                  {/* Timeline */}
                  <div>
                    <label htmlFor={`${id}-timeline`} className="block text-white/70 text-xs tracking-wide mb-1.5">
                      Timeline
                    </label>
                    <select className={[inputClass("timeline"), "cursor-pointer"].join(" ")} {...field("timeline")}>
                      {TIMELINES.map(t => <option key={t} value={t === "Select timeline" ? "" : t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="mb-8">
                  <label htmlFor={`${id}-message`} className="block text-white/70 text-xs tracking-wide mb-1.5">
                    Project Description <span className="text-[#D4A853]" aria-label="required">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your project — size, goals, any special requirements..."
                    className={[inputClass("message"), "resize-none"].join(" ")}
                    {...field("message")}
                    required
                  />
                  {errors.message && (
                    <p id={`${id}-message-err`} role="alert" className="text-red-400 text-xs mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-4 bg-[#D4A853] text-[#080808] font-bold text-sm tracking-widest uppercase rounded-lg hover:bg-[#e0b96a] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {status === "sending" ? (
                    <>
                      <svg className="animate-spin" viewBox="0 0 24 24" fill="none" width="16" height="16" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeOpacity="0.25"/>
                        <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                      Sending...
                    </>
                  ) : "Send Message"}
                </button>
              </form>
            )}
          </div>

          {/* Contact info sidebar */}
          <div className="flex flex-col gap-6">
            {[
              {
                label: "Phone",
                value: "(555) 000-0000",
                href: "tel:+15550000000",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" width="20" height="20" aria-hidden="true">
                    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
              },
              {
                label: "Email",
                value: "info@lagconstruction.com",
                href: "mailto:info@lagconstruction.com",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" width="20" height="20" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2" stroke="#D4A853" strokeWidth="1.5"/>
                    <path d="M2 8l10 6 10-6" stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                ),
              },
              {
                label: "Hours",
                value: "Mon–Fri 7am–6pm · Sat 8am–2pm",
                href: null,
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" width="20" height="20" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" stroke="#D4A853" strokeWidth="1.5"/>
                    <path d="M12 7v5l3 3" stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ),
              },
            ].map(item => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-6 bg-[#111111] border border-white/[0.06] rounded-2xl"
              >
                <div className="w-10 h-10 rounded-xl border border-[#D4A853]/20 bg-[#D4A853]/5 flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-white/40 text-xs tracking-widest uppercase mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-white text-sm hover:text-[#D4A853] transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white text-sm">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Promise card */}
            <div className="p-6 bg-[#D4A853]/[0.06] border border-[#D4A853]/15 rounded-2xl mt-2">
              <p className="text-[#D4A853] text-xs tracking-widest uppercase font-bold mb-2">Our Promise</p>
              <p className="text-white/60 text-sm leading-relaxed">
                Free consultation. No obligation. We respond to all inquiries within 1–2 business days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
