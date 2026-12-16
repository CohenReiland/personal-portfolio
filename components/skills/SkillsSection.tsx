import SkillCard from "./SkillCard";
import { monthsSince, skillGroups } from "./skills";

export default function SkillsSection() {
  // The skill I've used the longest gets a full bar
  const longestMonths = Math.max(
    ...skillGroups.flatMap((group) =>
      group.skills.map((skill) => monthsSince(skill.start)),
    ),
  );

  return (
    <section id="skills" className="relative px-6 pt-24 pb-60 bg-background">
      <div className="max-w-5xl mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">
          Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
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
