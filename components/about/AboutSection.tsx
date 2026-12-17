import AboutRunStats from "./AboutRunStats";
import type { RunningStats } from "@/services/garmin";

type AboutSectionProps = {
  runningStats: RunningStats | null;
};

export default function AboutSection({ runningStats }: AboutSectionProps) {
  return (
    <section id="about" className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-280 items-start gap-16 px-6 py-24 md:px-12 md:py-30 lg:grid-cols-2 xl:px-16">
        <div className="flex flex-col gap-5 text-[17px] leading-[1.7] text-body">
          <h2 className="text-[40px] font-semibold leading-[1.1] tracking-tight text-foreground">
            About
          </h2>
          <p>
            I&apos;m a Computer Science senior at North Dakota State University,
            minoring in artificial intelligence. I want to be a backend
            developer, and I&apos;ve been working toward that as a software
            engineering intern with NDDOT.
          </p>
          <p>
            Outside of code, I&apos;m a runner. I finished my first marathon in
            2026, and the numbers here update daily from my Garmin.
          </p>
        </div>

        <AboutRunStats stats={runningStats} />
      </div>
    </section>
  );
}
