import Link from "next/link";

const CTA_URL =
  "https://www.codingsoft.tech/start-project/?industry=real-estate&source=real-estate-demo";

export default function CTASection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative py-24 lg:py-32 overflow-hidden bg-[#1F1F1F]"
    >
      {/* Decorative gold line top */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, #C8A15A 30%, #E3C78B 50%, #C8A15A 70%, transparent)",
        }}
      />

      {/* Decorative background circles */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: "radial-gradient(circle, #C8A15A, transparent)" }}
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: "radial-gradient(circle, #C8A15A, transparent)" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 text-center">
        {/* Eyebrow */}
        <p className="text-xs tracking-[0.3em] uppercase text-[#C8A15A] mb-6 font-medium">
          Ready to Stand Out?
        </p>

        {/* Headline */}
        <h2
          id="cta-heading"
          className="font-serif text-[#F8F8F8] mb-6"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)", lineHeight: 1.1 }}
        >
          Your Clients Deserve a Website{" "}
          <em className="text-[#C8A15A]">This Good.</em>
        </h2>

        {/* Subtext */}
        <p className="text-[#D6D1CB] leading-relaxed mb-10 max-w-2xl mx-auto">
          CodingSoft Technology builds conversion-focused real estate websites
          for realtors, brokers, and property professionals who want a premium
          digital presence. Let&apos;s build yours.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="cta-section-primary"
            className="group inline-flex items-center justify-center gap-3 bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1F1F] font-semibold text-sm tracking-widest uppercase px-10 py-5 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(200,161,90,0.5)] hover:-translate-y-0.5"
          >
            Start My Project
            <svg
              aria-hidden="true"
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>

          <Link
            href="/demo/california"
            id="cta-section-demo"
            className="inline-flex items-center justify-center gap-2 border border-[#C8A15A] text-[#C8A15A] hover:bg-[#C8A15A]/10 font-semibold text-sm tracking-widest uppercase px-10 py-5 transition-all duration-300"
          >
            Explore Live Demo
          </Link>
        </div>

        {/* Trust badges */}
        <div className="mt-14 flex flex-wrap justify-center gap-8 text-xs text-[#D6D1CB]/80 tracking-widest uppercase">
          {[
            "✦ No Lock-in Contracts",
            "✦ Conversion-Focused UX",
            "✦ Full Source Code Ownership",
            "✦ Dedicated Support",
          ].map((badge) => (
            <span key={badge}>{badge}</span>
          ))}
        </div>
      </div>

      {/* Decorative gold line bottom */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, #C8A15A 30%, #E3C78B 50%, #C8A15A 70%, transparent)",
        }}
      />
    </section>
  );
}
