import SkillCard from "./SkillCard";
import { skillGroups } from "./skills";

export default function SkillsSection() {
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
              title={group.title}
              skills={group.skills}
              accentColor="bg-accent"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
