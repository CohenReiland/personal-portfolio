import { AppWindow, Braces, Database, type LucideIcon } from "lucide-react";

export type Skill = {
  name: string;
  start: string;
};

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: Braces,
    skills: [
      { name: "Java", start: "2024-08" },
      { name: "Python", start: "2026-06" },
      { name: "SQL", start: "2025-08" },
      { name: "C#", start: "2025-08" },
      { name: "TypeScript", start: "2025-12" },
    ],
  },
  {
    title: "Frontend",
    icon: AppWindow,
    skills: [
      { name: "Angular", start: "2026-01" },
      { name: "React / Next.js", start: "2025-12" },
      { name: "Blazor", start: "2025-08" },
    ],
  },
  {
    title: "Backend & Data",
    icon: Database,
    skills: [
      { name: "SQL Server", start: "2025-08" },
      { name: "PostgreSQL", start: "2025-11" },
      { name: "ASP.NET Core", start: "2025-08" },
      { name: "Claude API", start: "2026-07" },
    ],
  },
];

// Counts the months from a start month
export function monthsSince(start: string) {
  const [year, month] = start.split("-").map(Number);
  const today = new Date();

  return (today.getFullYear() - year) * 12 + (today.getMonth() + 1 - month);
}
