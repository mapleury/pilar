import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { HighlightsStrip } from "./components/HighlightsStrip";
import { WhyUsSection } from "./components/WhyUsSection";
import { FeaturesBentoSection } from "./components/FeaturesBentoSection";
import { Footer } from "./components/Footer";

export function LandingPage() {
  return (
    <div className="pilar-surface pilar-grid-bg min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <HighlightsStrip />
        <WhyUsSection />
        <FeaturesBentoSection />
      </main>
      <Footer />
    </div>
  );
}
