import Image from "next/image";

const CTA_URL =
  "https://www.codingsoft.tech/start-project/?industry=real-estate&source=real-estate-demo";

const PROPERTIES = [
  {
    id: "prop-waterfront",
    image: "/images/properties/waterfront.png",
    price: "$4,750,000",
    title: "Luxury Waterfront Residence",
    location: "Star Island, Miami Beach",
    beds: 6,
    baths: 7,
    sqft: "8,400",
    tag: "Featured",
    tagColor: "#C8A15A",
  },
  {
    id: "prop-condo",
    image: "/images/properties/condo.png",
    price: "$1,295,000",
    title: "Modern Downtown Condo",
    location: "Brickell, Miami",
    beds: 3,
    baths: 3,
    sqft: "2,100",
    tag: "New Listing",
    tagColor: "#5A9AC8",
  },
  {
    id: "prop-family",
    image: "/images/properties/family-home.png",
    price: "$1,875,000",
    title: "Family Home in South Florida",
    location: "Coral Gables, FL",
    beds: 5,
    baths: 4,
    sqft: "4,800",
    tag: "Pool & Spa",
    tagColor: "#5AC8A1",
  },
  {
    id: "prop-investment",
    image: "/images/properties/investment.png",
    price: "$6,200,000",
    title: "Investment Property Opportunity",
    location: "Aventura, FL",
    beds: 24,
    baths: 24,
    sqft: "18,500",
    tag: "High ROI",
    tagColor: "#C85A8C",
  },
];

function BedIcon() {
  return (
    <svg
      aria-hidden="true"
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3 12h18M3 12V8a2 2 0 012-2h14a2 2 0 012 2v4M3 12v5a1 1 0 001 1h16a1 1 0 001-1v-5"
      />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg
      aria-hidden="true"
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M4 12h16M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7M4 12V6a2 2 0 012-2h3v4"
      />
    </svg>
  );
}

function SqftIcon() {
  return (
    <svg
      aria-hidden="true"
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5"
      />
    </svg>
  );
}

export default function FeaturedProperties() {
  return (
    <section
      id="properties"
      aria-labelledby="properties-heading"
      className="py-24 lg:py-32 bg-[#2B2626]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-[#C8A15A] mb-3 font-medium">
            Demo Listings
          </p>
          <h2
            id="properties-heading"
            className="font-serif text-[#F8F8F8] mb-5"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            Featured Properties
          </h2>
          <p className="text-[#D6D1CB] max-w-2xl mx-auto leading-relaxed">
            Explore our curated selection of premium real estate across South
            Florida&apos;s most sought-after communities. These are demo listings
            showcasing how your properties can be presented online.
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROPERTIES.map((property) => (
            <article
              key={property.id}
              id={property.id}
              className="group bg-[#343030] border border-[#4A4444] overflow-hidden hover:border-[#C8A15A]/50 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
            >
              {/* Image Container */}
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Tag */}
                <span
                  className="absolute top-4 left-4 text-xs font-semibold tracking-widest uppercase px-3 py-1.5 text-[#1F1F1F]"
                  style={{ backgroundColor: property.tagColor }}
                >
                  {property.tag}
                </span>

                {/* Price overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1F1F1F] to-transparent p-6">
                  <p
                    className="font-serif text-[#C8A15A]"
                    style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}
                  >
                    {property.price}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-[#F8F8F8] text-xl mb-1">
                  {property.title}
                </h3>
                <p className="text-[#D6D1CB] text-sm mb-4 flex items-center gap-1.5">
                  <svg
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#C8A15A]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {property.location}
                </p>

                {/* Stats */}
                <div className="flex gap-6 text-sm text-[#D6D1CB] border-t border-[#4A4444] pt-4 mb-6">
                  <span className="flex items-center gap-1.5">
                    <BedIcon />
                    {property.beds} Beds
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BathIcon />
                    {property.baths} Baths
                  </span>
                  <span className="flex items-center gap-1.5">
                    <SqftIcon />
                    {property.sqft} sqft
                  </span>
                </div>

                {/* CTA */}
                <a
                  href={CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  id={`${property.id}-cta`}
                  className="block w-full text-center border border-[#C8A15A] text-[#C8A15A] hover:bg-[#C8A15A] hover:text-[#1F1F1F] text-sm font-semibold tracking-widest uppercase py-3 transition-all duration-300"
                >
                  Schedule a Tour
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-14">
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="properties-view-all"
            className="inline-flex items-center gap-3 border border-[#4A4444] hover:border-[#C8A15A] text-[#D6D1CB] hover:text-[#C8A15A] text-sm font-medium tracking-widest uppercase px-10 py-4 transition-all duration-300"
          >
            View All Properties
            <svg
              aria-hidden="true"
              className="w-4 h-4"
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
        </div>
      </div>
    </section>
  );
}
