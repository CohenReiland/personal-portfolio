import { monthsSince, type Skill, type SkillGroup } from "./skills";

type SkillCardProps = {
  group: SkillGroup;
  longestMonths: number;
};

// The header and every row share these columns
const columns =
  "grid grid-cols-[20px_minmax(0,1fr)_20%_28px] sm:grid-cols-[20px_minmax(0,1fr)_25%_28px] items-center gap-2.5";

export default function SkillCard({ group, longestMonths }: SkillCardProps) {
  const Icon = group.icon;

  return (
    <div className="flex flex-col gap-6 rounded-[18px] border border-border bg-surface p-5 sm:p-7">
      <div className="flex items-center gap-3.5">
        <span className="flex size-10 items-center justify-center rounded-[10px] bg-accent/10 text-accent">
          <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3 className="text-[19px] font-semibold tracking-tight text-foreground">
          {group.title}
        </h3>
      </div>

      <div>
        <div
          className={`${columns} h-7 font-mono text-[11px] uppercase tracking-[0.12em] text-muted`}
        >
          <span>#</span>
          <span className="col-span-2">Skill</span>
          <span className="text-right">Yrs</span>
        </div>

        {group.skills.map((skill, index) => (
          <SkillRow
            key={skill.name}
            skill={skill}
            number={index + 1}
            longestMonths={longestMonths}
          />
        ))}
      </div>
    </div>
  );
}

type SkillRowProps = {
  skill: Skill;
  number: number;
  longestMonths: number;
};

function SkillRow({ skill, number, longestMonths }: SkillRowProps) {
  const months = monthsSince(skill.start);
  const years = Math.floor(months / 12);

  return (
    <div className={`${columns} h-10 border-t border-border`}>
      <span className="font-mono text-xs text-muted">
        {number.toString().padStart(2, "0")}
      </span>
      <span className="truncate text-[15px] text-foreground">{skill.name}</span>
      <div className="h-1.5 overflow-hidden rounded-full bg-border">
        <div
          className="h-full rounded-full bg-accent"
          style={{ width: `${(months / longestMonths) * 100}%` }}
        />
      </div>
      <span className="whitespace-nowrap text-right font-mono text-[13px] text-foreground">
        {years < 1 ? "< 1" : years}
      </span>
    </div>
  );
}
