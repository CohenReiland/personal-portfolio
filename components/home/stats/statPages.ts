import type { RunningStats } from "@/services/garmin";
import type { GitHubStats } from "@/services/github";
import type { NeetCodeStats } from "@/services/neetcode";
import type { StatPageProps } from "./StatPage";
import { hackathons } from "./stats.json";

const GARMIN = "Garmin Forerunner 165";
const GITHUB = "via GitHub";
const NEETCODE = "via NeetCode";

// Formats running time to display longer runs correctly
function formatTime(seconds: number | null) {
  if (seconds === null) return "–";

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");

  return hours > 0
    ? `${hours}:${minutes.toString().padStart(2, "0")}:${rest}`
    : `${minutes}:${rest}`;
}

// Formats a date string to a readable format in the given timezone
function formatDate(date: string, timeZone: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone,
  });
}

// Shown when the data for a page can't load
function unavailablePage(
  title: string,
  name: string,
  source: string,
): StatPageProps {
  return {
    title,
    value: "–",
    unit: `${name} stats unavailable`,
    fields: [],
    source,
  };
}

// Display the hackathon information from stats.json
function hackathonPage(): StatPageProps {
  return {
    title: "Hackathons",
    value: hackathons.length.toString(),
    unit: "Completed",
    fields: hackathons.map(({ name, date }) => ({ label: name, value: date })),
    source: "stats.json",
  };
}

// Display the GitHub information
function gitHubPage(stats: GitHubStats | null): StatPageProps {
  if (!stats) return unavailablePage("GitHub", "GitHub", GITHUB);

  return {
    title: "GitHub",
    value: stats.publicRepos.toString(),
    unit: "Public repositories",
    fields: [
      { label: "Pinned", value: stats.pinnedRepos.toString() },
      { label: "Top language", value: stats.topLanguage ?? "–" },
    ],
    source: GITHUB,
  };
}

// Display the GitHub contributions information
function contributionsPage(stats: GitHubStats | null): StatPageProps {
  if (!stats) return unavailablePage("Contributions", "GitHub", GITHUB);

  return {
    title: "Contributions",
    value: stats.contributions.toLocaleString("en-US"),
    unit: "Contributions this year",
    fields: [
      { label: "Longest streak", value: `${stats.longestStreak} days` },
      { label: "Active days", value: stats.activeDays.toString() },
    ],
    source: GITHUB,
  };
}

// Display the NeetCode information
function neetCodePage(stats: NeetCodeStats | null): StatPageProps {
  if (!stats) return unavailablePage("NeetCode", "NeetCode", NEETCODE);

  return {
    title: "NeetCode",
    value: stats.solved.toString(),
    unit: "Problems solved",
    fields: [
      { label: "Python", value: stats.python.toString() },
      { label: "Java", value: stats.java.toString() },
      {
        label: "Last solved",
        value: formatDate(stats.lastSolved, "America/Chicago"),
      },
    ],
    source: NEETCODE,
  };
}

// Display the running personal records information
function runningPRsPage(stats: RunningStats | null): StatPageProps {
  if (!stats) return unavailablePage("Running PRs", "Running", GARMIN);

  const { fiveK, tenK, half, marathon } = stats.records;

  return {
    title: "Running PRs",
    value: formatTime(fiveK),
    unit: "5K personal record",
    fields: [
      { label: "10K", value: formatTime(tenK) },
      { label: "Half", value: formatTime(half) },
      { label: "Marathon", value: formatTime(marathon) },
    ],
    source: GARMIN,
  };
}

// Display the longest run information
function longestRunPage(stats: RunningStats | null): StatPageProps {
  const run = stats?.records.longestRun;

  if (!run) return unavailablePage("Longest Run", "Running", GARMIN);

  // Garmin date is already local
  const day = run.date.slice(0, 10);

  return {
    title: "Longest Run",
    value: run.miles.toFixed(1),
    unit: "Miles",
    fields: [
      { label: "Time", value: formatTime(run.seconds) },
      { label: "Date", value: formatDate(day, "UTC") },
    ],
    source: GARMIN,
  };
}

// The career stats pages in order.
export function getStatPages(
  gitHub: GitHubStats | null,
  neetCode: NeetCodeStats | null,
  running: RunningStats | null,
): StatPageProps[] {
  return [
    hackathonPage(),
    gitHubPage(gitHub),
    contributionsPage(gitHub),
    neetCodePage(neetCode),
    runningPRsPage(running),
    longestRunPage(running),
  ];
}
