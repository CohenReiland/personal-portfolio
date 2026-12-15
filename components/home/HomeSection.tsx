"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import Watch from "./watch/Watch";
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
      className="relative flex min-h-screen items-center justify-center border-b border-border bg-background"
    >
      <div className="mx-auto flex w-full max-w-300 flex-col items-center justify-center gap-12 px-6 py-24 md:flex-row md:px-12 xl:gap-18 xl:px-16">
        <div className="shrink-0">
          <Watch imageSrc="/profile.jpg" runningStats={runningStats} />
        </div>

        <div className="flex max-w-155 flex-1 flex-col gap-6 text-center md:text-left">
          <h1 className="text-5xl font-semibold leading-none tracking-tighter text-foreground xl:text-7xl">
            Cohen Reiland
          </h1>
          <p className="text-xl font-medium text-balance text-accent xl:whitespace-nowrap">
            Computer Science Senior @ NDSU · Software Engineer
          </p>
          <p className="max-w-135 text-[17px] leading-relaxed text-body">
            Computer Science student interested in building software that
            provides business value. Focusing on full-stack web development, AI,
            and LLMs.
          </p>
          <p className="flex items-center justify-center gap-2 pt-2 font-mono text-[13px] text-muted md:justify-start">
            <MapPin size={15} strokeWidth={1.5} aria-hidden="true" />
            Alexandria, MN
          </p>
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
