import { MapPin } from "lucide-react";
import Watch from "./watch/Watch";
import type { StatPageProps } from "./stats/StatPage";
import type { RunningStats } from "@/services/garmin";

type HomeSectionProps = {
  runningStats: RunningStats | null;
  statPages: StatPageProps[];
};

export default function HomeSection({
  runningStats,
  statPages,
}: HomeSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center border-b border-border bg-background"
    >
      <div className="mx-auto flex w-full max-w-300 flex-col items-center justify-center gap-12 px-6 py-12 md:flex-row md:px-12 md:py-24 xl:gap-18 xl:px-16">
        <div className="shrink-0">
          <Watch
            imageSrc="/profile.jpg"
            runningStats={runningStats}
            statPages={statPages}
          />
        </div>

        <div className="flex max-w-155 flex-1 flex-col gap-6 text-center md:text-left">
          <h1 className="text-5xl font-semibold leading-none tracking-tighter text-foreground xl:text-7xl">
            Cohen Reiland
          </h1>
          <p className="text-xl font-medium text-balance text-accent xl:whitespace-nowrap">
            Computer Science Senior @ NDSU · Software Engineer
          </p>
          <p className="max-w-135 text-[17px] leading-relaxed text-body">
            I build software that provides business value, with a focus on{" "}
            <span className="whitespace-nowrap">full-stack</span> web
            development, AI, and LLMs.
          </p>
          <p className="flex items-center justify-center gap-2 pt-2 font-mono text-[13px] text-muted md:justify-start">
            <MapPin size={15} strokeWidth={1.5} aria-hidden="true" />
            Alexandria, MN
          </p>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2.5 text-muted transition-colors hover:text-foreground md:flex"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
          Scroll
        </span>
        <span className="h-8 w-px bg-linear-to-b from-current to-transparent" />
      </a>
    </section>
  );
}
