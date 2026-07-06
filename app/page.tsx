import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import FeaturedProperties from "@/components/FeaturedProperties";
import AboutPreview from "@/components/AboutPreview";
import Communities from "@/components/Communities";
import CTASection from "@/components/CTASection";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SearchBar />
        <FeaturedProperties />
        <AboutPreview />
        <Communities />
        <CTASection />
        <LeadCaptureForm />
      </main>
      <Footer />
    </>
  );
}
