"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

// Both icons sit on top of each other, and only the current theme's icon shows
const iconStyle =
  "absolute transition duration-450 ease-out motion-reduce:transition-none";

export default function ThemeButton() {
  const { theme, toggleTheme } = useTheme();
  const label =
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={label}
      aria-label={label}
      className="relative flex size-11 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-border"
    >
      <Moon
        size={18}
        strokeWidth={1.5}
        className={`${iconStyle} -rotate-90 scale-50 opacity-0 dark:rotate-0 dark:scale-100 dark:opacity-100`}
      />
      <Sun
        size={18}
        strokeWidth={1.5}
        className={`${iconStyle} dark:rotate-90 dark:scale-50 dark:opacity-0`}
      />
    </button>
  );
}
