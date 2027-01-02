"use client";

import { MotionConfig } from "framer-motion";
import { Footer } from "./components/Footer";
import { HeroJourney } from "./components/HeroJourney";
import { Navbar } from "./components/Navbar";
import { Board, BookShelf, CallToAction } from "./components/Showcase";
import { EASE } from "./motion";

const FONT = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400..800&display=swap');
.landing, .landing h1, .landing h2, .landing h3 { font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, system-ui, sans-serif; }`;

export function LandingPage() {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease: EASE }}>
    <div className="landing min-h-screen bg-[#F7F8FC]">
      <style dangerouslySetInnerHTML={{ __html: FONT }} />
      <Navbar />
      <main className="-mt-20">
        <HeroJourney />
        <BookShelf />
        <Board />
        <CallToAction />
      </main>
      <Footer />
    </div>
    </MotionConfig>
  );
}
