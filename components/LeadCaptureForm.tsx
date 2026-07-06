"use client";

import { useState } from "react";

// TODO: Integrate email sending via Resend, EmailJS, or a Next.js Server Action.
// Intended recipient: contact@codingsoft.tech

const INDUSTRIES = [
  "Real Estate / Realty",
  "Mortgage / Lending",
  "Property Management",
  "Commercial Real Estate",
  "Other",
];

const SERVICES = [
  "Full Website Design & Development",
  "Landing Page",
  "IDX / MLS Integration",
  "Lead Capture & CRM Setup",
  "Website Redesign",
  "SEO & Digital Marketing",
  "Other",
];

const BUDGETS = [
  "Under $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000+",
  "Let's Discuss",
];

const TIMELINES = [
  "ASAP (under 2 weeks)",
  "1 Month",
  "2–3 Months",
  "3–6 Months",
  "Just Exploring",
];

interface FormState {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  industry: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
}

const INITIAL: FormState = {
  name: "",
  businessName: "",
  email: "",
  phone: "",
  industry: "Real Estate / Realty",
  service: "Full Website Design & Development",
  budget: "Let's Discuss",
  timeline: "Just Exploring",
  message: "",
};

type Status = "idle" | "submitting" | "success" | "error";

export default function LeadCaptureForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<Status>("idle");

  function set(field: keyof FormState) {
    return (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    // Simulate a delay and show success (Almost done state)
    await new Promise((r) => setTimeout(r, 1200));

    setStatus("success");
    setForm(INITIAL);
  }

  const inputCls =
    "w-full bg-[#2B2626] border border-[#4A4444] text-[#F8F8F8] placeholder-[#D6D1CB]/40 px-4 py-4 text-sm focus:outline-none focus:border-[#C8A15A] transition-colors duration-200";
  const selectCls =
    "w-full bg-[#2B2626] border border-[#4A4444] text-[#F8F8F8] px-4 py-4 text-sm focus:outline-none focus:border-[#C8A15A] transition-colors duration-200 cursor-pointer appearance-none";
  const labelCls =
    "block text-xs tracking-widest uppercase text-[#D6D1CB] mb-2 font-medium";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 lg:py-32 bg-[#2B2626]"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] uppercase text-[#C8A15A] mb-3 font-medium">
            Get Started
          </p>
          <h2
            id="contact-heading"
            className="font-serif text-[#F8F8F8] mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Request Your Realtor Website
          </h2>
          <p className="text-[#D6D1CB] max-w-xl mx-auto leading-relaxed">
            Tell us about your real estate business and goals. A CodingSoft
            Technology specialist will reach out within 24 hours.
          </p>
        </div>

        {/* Form */}
        {status === "success" ? (
          <div className="text-center py-16 px-8 border border-[#C8A15A]/30 bg-[#1F1F1F] max-w-2xl mx-auto">
            <span className="block text-4xl mb-6 text-[#C8A15A]">✦</span>
            <h3 className="font-serif text-[#F8F8F8] text-2xl mb-4">
              Almost done!
            </h3>
            <p className="text-[#D6D1CB] mb-8 max-w-md mx-auto leading-relaxed">
              This is a demo website. To securely submit your project request, please continue to the official CodingSoft Technology project form.
            </p>
            <a
              href="https://www.codingsoft.tech/start-project/?industry=real-estate&source=real-estate-demo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1F1F] font-semibold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-200 hover:shadow-[0_8px_30px_rgba(200,161,90,0.4)]"
            >
              Continue to Official Form
            </a>
            <p className="text-xs text-[#D6D1CB]/40 mt-4">
              You will be redirected to CodingSoft Technology.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            id="lead-capture-form"
            noValidate
            className="bg-[#1F1F1F] border border-[#4A4444] p-8 lg:p-12"
          >
            {/* Row 1: Name + Business Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="form-name" className={labelCls}>
                  Full Name <span aria-hidden="true" className="text-[#C8A15A]">*</span>
                </label>
                <input
                  id="form-name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Jane Smith"
                  value={form.name}
                  onChange={set("name")}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="form-business" className={labelCls}>
                  Business Name
                </label>
                <input
                  id="form-business"
                  type="text"
                  autoComplete="organization"
                  placeholder="Smith Realty Group"
                  value={form.businessName}
                  onChange={set("businessName")}
                  className={inputCls}
                />
              </div>
            </div>

            {/* Row 2: Email + Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="form-email" className={labelCls}>
                  Email Address <span aria-hidden="true" className="text-[#C8A15A]">*</span>
                </label>
                <input
                  id="form-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="jane@smithrealty.com"
                  value={form.email}
                  onChange={set("email")}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="form-phone" className={labelCls}>
                  Phone Number
                </label>
                <input
                  id="form-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 (305) 555-0100"
                  value={form.phone}
                  onChange={set("phone")}
                  className={inputCls}
                />
              </div>
            </div>

            {/* Row 3: Industry + Service */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="relative">
                <label htmlFor="form-industry" className={labelCls}>
                  Industry
                </label>
                <select
                  id="form-industry"
                  value={form.industry}
                  onChange={set("industry")}
                  className={selectCls}
                >
                  {INDUSTRIES.map((i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
                <svg
                  aria-hidden="true"
                  className="absolute right-4 bottom-4 w-4 h-4 text-[#C8A15A] pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <div className="relative">
                <label htmlFor="form-service" className={labelCls}>
                  Service Needed
                </label>
                <select
                  id="form-service"
                  value={form.service}
                  onChange={set("service")}
                  className={selectCls}
                >
                  {SERVICES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                <svg
                  aria-hidden="true"
                  className="absolute right-4 bottom-4 w-4 h-4 text-[#C8A15A] pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Row 4: Budget + Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="relative">
                <label htmlFor="form-budget" className={labelCls}>
                  Budget Range
                </label>
                <select
                  id="form-budget"
                  value={form.budget}
                  onChange={set("budget")}
                  className={selectCls}
                >
                  {BUDGETS.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
                <svg
                  aria-hidden="true"
                  className="absolute right-4 bottom-4 w-4 h-4 text-[#C8A15A] pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              <div className="relative">
                <label htmlFor="form-timeline" className={labelCls}>
                  Timeline
                </label>
                <select
                  id="form-timeline"
                  value={form.timeline}
                  onChange={set("timeline")}
                  className={selectCls}
                >
                  {TIMELINES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <svg
                  aria-hidden="true"
                  className="absolute right-4 bottom-4 w-4 h-4 text-[#C8A15A] pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Message */}
            <div className="mb-8">
              <label htmlFor="form-message" className={labelCls}>
                Tell Us About Your Project
              </label>
              <textarea
                id="form-message"
                rows={5}
                placeholder="Describe your real estate brand, goals, and any specific features you need on your website…"
                value={form.message}
                onChange={set("message")}
                className={`${inputCls} resize-none`}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              id="form-submit"
              disabled={status === "submitting"}
              className="w-full bg-[#C8A15A] hover:bg-[#E3C78B] disabled:opacity-60 disabled:cursor-not-allowed text-[#1F1F1F] font-semibold text-sm tracking-widest uppercase py-5 transition-all duration-200 hover:shadow-[0_8px_30px_rgba(200,161,90,0.4)]"
            >
              {status === "submitting" ? "Sending…" : "Start My Project →"}
            </button>

            <p className="text-center text-xs text-[#D6D1CB]/50 mt-4">
              By submitting, you agree to be contacted by CodingSoft Technology
              at contact@codingsoft.tech. No spam, ever.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
