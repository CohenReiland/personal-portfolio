import { ArrowUpRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import type { PinnedRepo } from "@/services/github";

export default function ProjectsSection({ repos }: { repos: PinnedRepo[] }) {
  return (
    <section id="projects" className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-280 flex-col gap-10 px-6 py-24 md:px-12 md:py-30 xl:px-16">
        <div className="flex flex-wrap items-end justify-between gap-x-6">
          <h2 className="text-[40px] font-semibold leading-[1.1] tracking-tight text-foreground">
            Projects
          </h2>
          <a
            href="https://github.com/CohenReiland"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            View all on GitHub
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        {repos.length > 0 ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {repos.map((repo) => (
              <ProjectCard key={repo.name} repo={repo} />
            ))}
          </div>
        ) : (
          <p className="text-[17px] text-body">
            Projects can&apos;t load right now, but they&apos;re all on my
            GitHub.
          </p>
        )}
      </div>
    </section>
  );
}
