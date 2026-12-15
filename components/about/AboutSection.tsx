import AboutRunStats from "./AboutRunStats";
import type { RunningStats } from "@/services/garmin";

type AboutSectionProps = {
  runningStats: RunningStats | null;
};

export default function AboutSection({ runningStats }: AboutSectionProps) {
  return (
    <section id="about" className="relative px-6 pt-24 pb-60 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12 text-center">
          About Me
        </h2>

        <div className="mt-12 text-center">
          <p className="text-lg text-body max-w-3xl mx-auto">
            I&apos;m a Computer Science sophomore at NDSU with a passion for
            software engineering and AI. I enjoy building projects that
            challenge my problem-solving skills and continuously learning new
            technologies.
          </p>
          <AboutRunStats stats={runningStats} />
        </div>
      </div>
    </section>
  );
}
