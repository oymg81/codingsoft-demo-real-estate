import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CaliforniaSubregion } from "@/lib/demo/types";
import { CALIFORNIA_DEMO_CONFIG } from "@/lib/demo/regions/california/config";

export const metadata: Metadata = {
  title: "Southern California Communities Guide",
  description:
    "Explore fictional neighborhood guides across Orange County, Los Angeles County, and the Inland Empire.",
};

const SUBREGION_ORDER: CaliforniaSubregion[] = [
  "Orange County",
  "Los Angeles County",
  "Inland Empire",
];

export default function CaliforniaCommunitiesPage() {
  const { communities, properties, basePath } = CALIFORNIA_DEMO_CONFIG;

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
        {/* Header */}
        <header className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#6D4E1B] mb-2">
            Regional Neighborhood Showcase · Fictional Demo
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1F1C1A] mb-4">
            Southern California Communities
          </h1>
          <p className="text-base text-[#544C45] leading-relaxed">
            Explore 10 featured communities across Orange County, Los Angeles
            County, and the Inland Empire. Select any city to filter its
            fictional demo listings directly in the property search.
          </p>
        </header>

        {/* Grouped Subregions */}
        {SUBREGION_ORDER.map((subregion) => {
          const regionCommunities = communities.filter(
            (c) => c.region === subregion
          );
          if (!regionCommunities.length) return null;

          return (
            <section
              key={subregion}
              aria-labelledby={`region-${subregion.toLowerCase().replace(/\s+/g, "-")}`}
              className="space-y-6"
            >
              <div className="border-b border-[#DDD5C7] pb-3 flex items-baseline justify-between gap-4">
                <h2
                  id={`region-${subregion.toLowerCase().replace(/\s+/g, "-")}`}
                  className="font-serif text-3xl text-[#1F1C1A]"
                >
                  {subregion}
                </h2>
                <span className="text-xs text-[#544C45] uppercase tracking-[0.16em]">
                  {regionCommunities.length}{" "}
                  {regionCommunities.length === 1 ? "Community" : "Communities"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {regionCommunities.map((community) => {
                  const demoCount = properties.filter(
                    (p) => p.city === community.name
                  ).length;

                  return (
                    <article
                      key={community.id}
                      className="bg-white border border-[#DDD5C7] overflow-hidden flex flex-col"
                    >
                      <div className="relative aspect-[16/9] bg-[#ECE6DC]">
                        <Image
                          src={community.image}
                          alt={community.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <div className="absolute top-3 left-3 bg-[#1F1C1A]/90 text-[#E3C78B] text-[10px] font-semibold tracking-[0.16em] uppercase px-2.5 py-1">
                          ZIP: {community.zipCodes.join(", ")}
                        </div>
                      </div>

                      <div className="p-6 sm:p-7 flex-1 flex flex-col">
                        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6D4E1B] mb-1">
                          {community.tagline}
                        </p>
                        <h3 className="font-serif text-3xl text-[#1F1C1A] mb-2">
                          {community.name}
                        </h3>
                        <p className="text-sm text-[#544C45] leading-relaxed mb-4">
                          {community.description}
                        </p>

                        <p className="text-xs text-[#3D3732] mb-3">
                          <strong className="uppercase tracking-wider text-[#6D4E1B]">
                            Architecture:
                          </strong>{" "}
                          {community.architecturalStyle}
                        </p>

                        <ul className="space-y-1.5 text-xs text-[#3D3732] mb-6">
                          {community.lifestyleHighlights.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>

                        <div className="mt-auto pt-4 border-t border-[#ECE6DC] flex items-center justify-between gap-4">
                          <span className="text-xs text-[#544C45]">
                            {demoCount} fictional demo{" "}
                            {demoCount === 1 ? "listing" : "listings"}
                          </span>
                          <Link
                            href={`${basePath}/properties?city=${encodeURIComponent(community.name)}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#6D4E1B] hover:text-[#1F1C1A] transition-colors"
                          >
                            View {community.name} Homes →
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
