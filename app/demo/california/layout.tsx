import type { Metadata } from "next";
import { CALIFORNIA_DEMO_CONFIG } from "@/lib/demo/regions/california/config";
import { DEMO_NOINDEX_ROBOTS } from "@/lib/demo/seo";
import { FavoritesProvider } from "@/components/demo/FavoritesProvider";
import DemoBanner from "@/components/demo/DemoBanner";
import DemoNavbar from "@/components/demo/DemoNavbar";
import DemoFooter from "@/components/demo/DemoFooter";

export const metadata: Metadata = {
  title: {
    default: `${CALIFORNIA_DEMO_CONFIG.branding.brandName} | Southern California Real Estate Demo`,
    template: `%s | ${CALIFORNIA_DEMO_CONFIG.branding.brandName} (Demo)`,
  },
  description:
    "Interactive Southern California real estate website demonstration created by CodingSoft Technology. Fictional listings across Orange County, Los Angeles, and the Inland Empire.",
  robots: DEMO_NOINDEX_ROBOTS,
};

export default function CaliforniaDemoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <FavoritesProvider storageKey={CALIFORNIA_DEMO_CONFIG.branding.storageKey}>
      <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1F1C1A]">
        <DemoBanner branding={CALIFORNIA_DEMO_CONFIG.branding} />
        <DemoNavbar
          branding={CALIFORNIA_DEMO_CONFIG.branding}
          navigation={CALIFORNIA_DEMO_CONFIG.navigation}
          basePath={CALIFORNIA_DEMO_CONFIG.basePath}
        />
        <main
          id="demo-main-content"
          tabIndex={-1}
          className="flex-1 focus:outline-none"
        >
          {children}
        </main>
        <DemoFooter config={CALIFORNIA_DEMO_CONFIG} />
      </div>
    </FavoritesProvider>
  );
}
