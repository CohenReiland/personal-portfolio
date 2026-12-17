import { ArrowUpRight, Github } from "lucide-react";
import type { PinnedRepo } from "@/services/github";

export default function ProjectCard({ repo }: { repo: PinnedRepo }) {
  const lastUpdated = new Date(repo.pushedAt).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "America/Chicago",
  });

  return (
    <article className="row-span-5 grid min-w-0 grid-cols-1 grid-rows-subgrid gap-4.5 rounded-[18px] border border-border bg-surface p-5 sm:p-7">
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-body">
          <Github size={16} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span className="truncate font-mono text-xs text-muted">
          CohenReiland / {repo.name}
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        <h3 className="text-[22px] font-semibold leading-tight tracking-tight text-foreground">
          {repo.title}
        </h3>
        <p className="text-[15px] leading-relaxed text-body">
          {repo.description}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 border-y border-border py-4">
        {repo.language && (
          <div>
            <p className="text-xs text-muted">Language</p>
            <p className="mt-1 flex items-center gap-1.5 font-semibold text-foreground">
              <span
                className="size-2.25 rounded-full"
                style={{ backgroundColor: repo.language.color }}
              />
              {repo.language.name}
            </p>
          </div>
        )}
        <div>
          <p className="text-xs text-muted">Last updated</p>
          <p className="mt-1 font-semibold text-foreground">{lastUpdated}</p>
        </div>
      </div>

      <ul className="flex flex-wrap content-start gap-2">
        {repo.topics.map((topic) => (
          <li
            key={topic}
            className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-body"
          >
            {topic}
          </li>
        ))}
      </ul>

      <a
        href={repo.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View the ${repo.title} repository`}
        className="flex min-h-11 items-center gap-1.5 justify-self-start text-sm font-medium text-accent hover:underline"
      >
        View repository
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </article>
  );
}
