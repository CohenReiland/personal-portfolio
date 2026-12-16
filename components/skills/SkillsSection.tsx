import SkillCard from "./SkillCard";
import { monthsSince, skillGroups } from "./skills";

export default function SkillsSection() {
  // The oldest skill gets a full bar
  const longestMonths = Math.max(
    ...skillGroups.flatMap((group) =>
      group.skills.map((skill) => monthsSince(skill.start)),
    ),
  );

  return (
    <section id="skills" className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-280 flex-col gap-10 px-6 py-24 md:px-12 md:py-30 xl:px-16">
        <h2 className="text-[40px] font-semibold leading-[1.1] tracking-tight text-foreground">
          Skills
        </h2>

        <div className="grid gap-6 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <SkillCard
              key={group.title}
              group={group}
              longestMonths={longestMonths}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
