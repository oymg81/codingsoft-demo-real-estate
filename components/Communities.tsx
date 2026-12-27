import Image from "next/image";

const CTA_URL =
  "https://www.codingsoft.tech/start-project/?industry=real-estate&source=real-estate-demo";

const COMMUNITIES = [
  {
    id: "community-brickell",
    name: "Brickell",
    subtitle: "Miami's Financial Hub",
    image: "/images/communities/brickell.png",
    listings: "180+ Listings",
    priceFrom: "From $800K",
    desc: "Dynamic urban living with luxury high-rises, world-class dining, and waterfront views.",
  },
  {
    id: "community-coral-gables",
    name: "Coral Gables",
    subtitle: "The City Beautiful",
    image: "/images/communities/coral-gables.png",
    listings: "95+ Listings",
    priceFrom: "From $1.2M",
    desc: "Timeless Mediterranean architecture, lush tree-lined streets, and prestigious neighborhoods.",
  },
  {
    id: "community-aventura",
    name: "Aventura",
    subtitle: "Intracoastal Luxury",
    image: "/images/communities/aventura.png",
    listings: "130+ Listings",
    priceFrom: "From $500K",
    desc: "Upscale waterfront towers, marina living, and proximity to world-class shopping.",
  },
  {
    id: "community-miami-beach",
    name: "Miami Beach",
    subtitle: "Iconic Beach Living",
    image: "/images/communities/miami-beach.png",
    listings: "220+ Listings",
    priceFrom: "From $650K",
    desc: "Art Deco glamour meets modern luxury on the shores of the Atlantic Ocean.",
  },
];

export default function Communities() {
  return (
    <section
      id="communities"
      aria-labelledby="communities-heading"
      className="py-24 lg:py-32 bg-[#2B2626]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-[#C8A15A] mb-3 font-medium">
            South Florida
          </p>
          <h2
            id="communities-heading"
            className="font-serif text-[#F8F8F8] mb-5"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Explore Communities
          </h2>
          <p className="text-[#D6D1CB] max-w-2xl mx-auto leading-relaxed">
            Discover South Florida&apos;s most prestigious neighborhoods. Each
            community offers a unique lifestyle — from vibrant city living to
            tranquil waterfront retreats.
          </p>
        </div>

        {/* Communities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-[#4A4444]">
          {COMMUNITIES.map((community, idx) => (
            <div
              key={community.id}
              id={community.id}
              className={`group relative overflow-hidden h-96 ${
                idx < COMMUNITIES.length - 1
                  ? "border-b md:border-b-0 md:border-r border-[#4A4444]"
                  : ""
              } cursor-pointer`}
            >
              {/* Background Image */}
              <Image
                src={community.image}
                alt={`${community.name} community`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Default overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1F1F] via-[#1F1F1F]/40 to-transparent transition-opacity duration-300" />

              {/* Default content (always visible) */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-0 transition-transform duration-300 group-hover:-translate-y-4">
                <p className="text-xs tracking-[0.2em] uppercase text-[#C8A15A] mb-1 font-medium">
                  {community.subtitle}
                </p>
                <h3 className="font-serif text-[#F8F8F8] text-2xl mb-1">
                  {community.name}
                </h3>
                <p className="text-[#D6D1CB] text-xs">{community.listings}</p>
              </div>

              {/* Hover reveal */}
              <div className="absolute inset-0 bg-[#C8A15A]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-center items-center text-center p-6">
                <h3 className="font-serif text-[#1F1F1F] text-2xl mb-2">
                  {community.name}
                </h3>
                <p className="text-[#1F1F1F]/80 text-sm mb-3 leading-relaxed">
                  {community.desc}
                </p>
                <p className="text-[#1F1F1F] font-bold text-sm mb-5">
                  {community.priceFrom}
                </p>
                <a
                  href={CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`${community.id}-cta`}
                  className="inline-block border-2 border-[#1F1F1F] text-[#1F1F1F] hover:bg-[#1F1F1F] hover:text-[#C8A15A] text-xs font-semibold tracking-widest uppercase px-6 py-3 transition-all duration-200"
                >
                  Explore →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="communities-all-cta"
            className="inline-flex items-center gap-2 text-[#C8A15A] hover:text-[#E3C78B] text-sm font-medium tracking-widest uppercase underline underline-offset-4 transition-colors duration-200"
          >
            View All South Florida Communities
          </a>
        </div>
      </div>
    </section>
  );
}
