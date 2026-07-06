import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.codingsoft.tech"),
  title: "Premium Real Estate Websites | CodingSoft Technology Demo",
  description:
    "A luxury real estate website demo by CodingSoft Technology — showcasing premium web design for realtors, brokers, and real estate professionals. Built to convert leads.",
  keywords: [
    "real estate website",
    "luxury realtor website",
    "real estate web design",
    "CodingSoft Technology",
    "realtor website demo",
    "property website",
  ],
  icons: {
    icon: "/branding/favicon.png",
    shortcut: "/branding/favicon.png",
    apple: "/branding/favicon.png",
  },
  openGraph: {
    title: "Premium Real Estate Websites | CodingSoft Technology",
    description:
      "See what a premium real estate website looks like. Built by CodingSoft Technology for realtors, brokers, and property professionals.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/branding/logo-card.png",
        width: 1200,
        height: 630,
        alt: "CodingSoft Technology — Real Estate Website Demo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium Real Estate Websites | CodingSoft Technology",
    description:
      "A luxury real estate website demo built for realtors, brokers, and property professionals.",
    images: ["/branding/logo-card.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#2B2626] text-[#F8F8F8]">
        {children}
      </body>
    </html>
  );
}
