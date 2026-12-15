"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import HeroWatch from "./watch/HeroWatch";
import type { RunningStats } from "@/services/garmin";

type HomeSectionProps = {
  runningStats: RunningStats | null;
};

export default function HomeSection({ runningStats }: HomeSectionProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 bg-background"
    >
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Watch Half */}
        <div className="flex justify-center md:justify-end mb-4 md:mb-0">
          <HeroWatch imageSrc="/profile.jpg" runningStats={runningStats} />
        </div>
        {/* Personal Half */}
        <div className="text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Cohen <span className="text-accent">Reiland</span>
          </h1>
          <p className="text-xl text-body mb-6 text-center md:text-left">
            Computer Science Sophomore @ NDSU | Software Engineer
          </p>
          <p className="text-lg text-muted mb-6 text-center md:text-left">
            Motivated computer science student with a strong interest in
            software engineering and artificial intelligence.
          </p>
          <div className="mt-6 flex items-center justify-center md:justify-start gap-2 text-muted">
            <MapPin size={18} className="text-muted" />
            <span>Alexandria, MN</span>
          </div>
        </div>
      </div>

      {!scrolled && (
        <div className="absolute bottom-10 text-4xl font-bold animate-bounce text-muted">
          ↓
        </div>
      )}
    </section>
  );
}
