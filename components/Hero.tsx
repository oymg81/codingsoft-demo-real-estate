import Link from "next/link";
import HeroVideo from "./HeroVideo";
import { existsSync } from "fs";
import path from "path";

const CTA_URL =
  "https://www.codingsoft.tech/start-project/?industry=real-estate&source=real-estate-demo";

// Check if the video file exists (server-side)
function videoExists(): boolean {
  try {
    const videoPath = path.join(process.cwd(), "public", "videos", "hero-real-estate.mp4");
    return existsSync(videoPath);
  } catch {
    return false;
  }
}

export default function Hero() {
  const hasVideo = videoExists();

  return (
    <section
      id="home"
      aria-label="Hero — Premium Real Estate Websites"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ── Background: Video or Gradient Fallback ── */}
      {hasVideo ? (
        <HeroVideo
          src="/videos/hero-real-estate.mp4"
          poster="/images/properties/waterfront.png"
        />
      ) : (
        /* Gradient fallback when video is not available */
        <div
          aria-hidden="true"
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `
              url('/images/properties/waterfront.png')
            `,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      )}

      {/* ── Overlay gradient for legibility ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(27,22,22,0.55) 0%, rgba(27,22,22,0.6) 50%, rgba(27,22,22,0.85) 100%)",
        }}
      />

      {/* ── Subtle gold top accent line ── */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px]"
        style={{
          background:
            "linear-gradient(to right, transparent, #C8A15A 30%, #E3C78B 50%, #C8A15A 70%, transparent)",
        }}
      />

      {/* ── Hero Content ── */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-10 pt-28 pb-20 lg:py-24 text-center">
        {/* Eyebrow label */}
        <p
          className="animate-fade-in delay-100 mb-6 inline-block text-xs font-semibold tracking-[0.3em] uppercase text-[#C8A15A] border border-[#C8A15A]/40 px-4 py-2"
        >
          CodingSoft Technology · Real Estate Demo
        </p>

        {/* Main Headline */}
        <h1
          className="animate-fade-in-up delay-200 font-serif text-white leading-tight mb-3"
          style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)" }}
        >
          Premium Real Estate Websites.
        </h1>

        {/* Sub-headline in gold italic */}
        <h2
          className="animate-fade-in-up delay-300 font-serif italic mb-8"
          style={{
            fontSize: "clamp(2rem, 4.5vw, 4rem)",
            color: "#C8A15A",
            fontWeight: 400,
          }}
        >
          Built to Convert Leads.
        </h2>

        {/* Subtitle */}
        <p
          className="animate-fade-in-up delay-400 mx-auto mb-12 text-[#F8F8F8] font-medium leading-relaxed"
          style={{
            fontSize: "clamp(1rem, 1.5vw, 1.4rem)",
            maxWidth: "820px",
            textShadow: "0 2px 18px rgba(0,0,0,.45)",
            fontFamily: "var(--font-sans)",
          }}
        >
          A luxury website demo by CodingSoft Technology for realtors, brokers,
          and real estate professionals who want a modern digital presence.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up delay-500 flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-center">
          <Link
            href="/demo/california"
            id="hero-live-demo-cta"
            className="group inline-flex items-center gap-3 bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1F1F] font-semibold text-sm tracking-widest uppercase px-9 py-5 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(200,161,90,0.45)] hover:-translate-y-0.5"
          >
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#1F1F1F]"
            />
            Explore Live Demo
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
          </Link>

          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-primary-cta"
            className="inline-flex items-center gap-2 border border-[#C8A15A] text-[#C8A15A] hover:bg-[#C8A15A]/15 font-semibold text-sm tracking-widest uppercase px-9 py-5 transition-all duration-300"
          >
            Request This Website
          </a>

          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-secondary-cta"
            className="inline-flex items-center gap-2 border border-[#F8F8F8]/35 text-[#F8F8F8] hover:border-[#C8A15A] hover:text-[#C8A15A] font-semibold text-sm tracking-widest uppercase px-8 py-5 transition-all duration-300"
          >
            Schedule a Demo
          </a>
        </div>

        {/* Platform Capabilities Row */}
        <div className="animate-fade-in-up delay-600 mt-16 flex flex-wrap justify-center gap-12 border-t border-[#4A4444]/60 pt-12">
          {[
            { value: "Interactive", label: "Property Search & Lead Flows" },
            { value: "Mobile-First", label: "Responsive Architecture" },
            { value: "SEO-Ready", label: "Modern Next.js Foundation" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="font-serif text-[#C8A15A]"
                style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.25rem)" }}
              >
                {stat.value}
              </p>
              <p className="text-xs tracking-widest uppercase text-[#D6D1CB] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-scroll-bounce">
        <span className="text-xs tracking-widest uppercase text-[#D6D1CB]/70">
          Scroll
        </span>
        <svg
          aria-hidden="true"
          className="w-4 h-4 text-[#C8A15A]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
}
