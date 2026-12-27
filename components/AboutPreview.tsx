import Image from "next/image";

const CTA_URL =
  "https://www.codingsoft.tech/start-project/?industry=real-estate&source=real-estate-demo";

const FEATURES = [
  {
    icon: "✦",
    title: "Luxury Design",
    desc: "High-end aesthetics that reflect the prestige of your real estate brand.",
  },
  {
    icon: "◈",
    title: "Lead Generation",
    desc: "Smart forms and conversion-focused CTAs to capture qualified buyer and seller leads.",
  },
  {
    icon: "⬡",
    title: "IDX Integration",
    desc: "Seamless MLS property search integration for live listings on your website.",
  },
  {
    icon: "◎",
    title: "Mobile First",
    desc: "Fully responsive across all devices — built for how buyers actually browse.",
  },
];

export default function AboutPreview() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-24 lg:py-32 bg-[#1F1F1F]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Text */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[#C8A15A] mb-4 font-medium">
              About This Demo
            </p>
            <h2
              id="about-heading"
              className="font-serif text-[#F8F8F8] mb-6"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
            >
              Real Estate Websites That Work as Hard as You Do
            </h2>
            <p className="text-[#D6D1CB] leading-relaxed mb-5">
              This is a demonstration website built by{" "}
              <strong className="text-[#C8A15A]">CodingSoft Technology</strong>{" "}
              to showcase what a premium real estate digital presence looks like.
              Every detail — from the hero video to the lead capture form — is
              engineered for maximum impact and conversion.
            </p>
            <p className="text-[#D6D1CB] leading-relaxed mb-8">
              Whether you&apos;re an independent realtor, a boutique brokerage, or a
              large real estate team, CodingSoft Technology delivers custom
              websites that elevate your brand and drive measurable results.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="about-primary-cta"
                className="inline-flex items-center gap-2 bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1F1F] font-semibold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-200 hover:shadow-[0_8px_30px_rgba(200,161,90,0.35)]"
              >
                Get My Realtor Website
              </a>
              <a
                href={CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                id="about-secondary-cta"
                className="inline-flex items-center gap-2 border border-[#4A4444] hover:border-[#C8A15A] text-[#D6D1CB] hover:text-[#C8A15A] font-medium text-sm tracking-widest uppercase px-8 py-4 transition-all duration-200"
              >
                Schedule a Demo
              </a>
            </div>
          </div>

          {/* Right: Vertical Logo Brand Block + Feature Cards */}
          <div className="flex flex-col gap-6">
            {/* Vertical Logo — premium brand block */}
            <div className="bg-[#2B2626] border border-[#4A4444] p-8 flex flex-col items-center justify-center gap-4 text-center">
              <Image
                src="/branding/logo-vertical.png"
                alt="CodingSoft Technology — Realtors Website"
                width={860}
                height={1080}
                sizes="(max-width: 1023px) 200px, 240px"
                className="h-52 w-auto object-contain max-w-[240px]"
              />
              <p className="text-xs tracking-[0.25em] uppercase text-[#C8A15A] font-medium">
                Professional · Modern · Results-Driven
              </p>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FEATURES.map((feat) => (
                <div
                  key={feat.title}
                  className="bg-[#2B2626] border border-[#4A4444] hover:border-[#C8A15A]/50 p-6 transition-all duration-300 group"
                >
                  <span
                    className="block text-2xl text-[#C8A15A] mb-3 group-hover:scale-110 transition-transform duration-200"
                    aria-hidden="true"
                  >
                    {feat.icon}
                  </span>
                  <h3 className="font-serif text-[#F8F8F8] text-lg mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-[#D6D1CB] text-sm leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Engineering Highlights Strip */}
        <div className="mt-20 pt-12 border-t border-[#4A4444] grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "Custom UI", label: "Tailored Brand Design" },
            { value: "IDX-Ready", label: "MLS Search Architecture" },
            { value: "WCAG AA", label: "Accessible & Fast" },
            { value: "Full Code", label: "Client Source Ownership" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p
                className="font-serif text-[#C8A15A] mb-1"
                style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}
              >
                {item.value}
              </p>
              <p className="text-xs text-[#D6D1CB] tracking-widest uppercase">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
