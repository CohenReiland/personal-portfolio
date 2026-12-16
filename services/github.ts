const GITHUB_API = "https://api.github.com/graphql";
const ONE_HOUR = 60 * 60;
const MAX_TOPICS = 5;

// Sort the topics so that technologies show first
const PREFERRED_TOPICS = [
  "nextjs",
  "react",
  "angular",
  "aspnet-core",
  "blazor",
  "typescript",
  "csharp",
  "firebase",
  "firebase-auth",
  "sql-server",
  "entity-framework-core",
  "claude-ai",
  "graph-algorithms",
  "cytoscape-js",
  "tailwindcss",
  "framer-motion",
];

const PINNED_REPOS_QUERY = `
  query {
    user(login: "CohenReiland") {
      pinnedItems(first: 6, types: REPOSITORY) {
        nodes {
          ... on Repository {
            name
            description
            url
            pushedAt
            isPrivate
            primaryLanguage { name color }
            repositoryTopics(first: 20) { nodes { topic { name } } }
          }
        }
      }
    }
  }
`;

const STATS_QUERY = `
  query ($yearStart: DateTime!) {
    user(login: "CohenReiland") {
      repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER) {
        totalCount
        nodes { isFork primaryLanguage { name } }
      }
      pinnedItems(types: REPOSITORY) { totalCount }
      contributionsCollection(from: $yearStart) {
        contributionCalendar {
          totalContributions
          weeks { contributionDays { contributionCount } }
        }
      }
    }
  }
`;

type GitHubRepo = {
  name: string;
  description: string | null;
  url: string;
  pushedAt: string;
  isPrivate: boolean;
  primaryLanguage: { name: string; color: string } | null;
  repositoryTopics: { nodes: { topic: { name: string } }[] };
};

type StatsRepo = {
  isFork: boolean;
  primaryLanguage: { name: string } | null;
};

type ContributionCalendar = {
  totalContributions: number;
  weeks: { contributionDays: { contributionCount: number }[] }[];
};

export type PinnedRepo = {
  name: string;
  title: string;
  description: string | null;
  url: string;
  pushedAt: string;
  language: { name: string; color: string } | null;
  topics: string[];
};

export type GitHubStats = {
  publicRepos: number;
  pinnedRepos: number;
  topLanguage: string | null;
  contributions: number;
  longestStreak: number;
  activeDays: number;
};

// Fetch github repo data and cache it
export async function fetchGitHub(query: string, variables = {}) {
  const response = await fetch(GITHUB_API, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: ONE_HOUR },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch from GitHub (${response.status})`);
  }

  const { data, errors } = await response.json();

  // Throw reported errors
  if (errors) {
    throw new Error(`Failed to fetch from GitHub (${errors[0].message})`);
  }

  return data;
}

// Turns titles with dashes into clean titles
function getTitle(name: string) {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function pickTopics(topics: string[]) {
  const preferred = PREFERRED_TOPICS.filter((topic) => topics.includes(topic));
  const others = topics.filter((topic) => !PREFERRED_TOPICS.includes(topic));

  return [...preferred, ...others].slice(0, MAX_TOPICS);
}

// Loads the repos pinned on my GitHub profile.
export async function getPinnedRepos(): Promise<PinnedRepo[]> {
  const data = await fetchGitHub(PINNED_REPOS_QUERY);
  const repos: GitHubRepo[] = data.user.pinnedItems.nodes;

  return repos
    .filter((repo) => !repo.isPrivate)
    .map((repo) => ({
      name: repo.name,
      title: getTitle(repo.name),
      description: repo.description,
      url: repo.url,
      pushedAt: repo.pushedAt,
      language: repo.primaryLanguage,
      topics: pickTopics(
        repo.repositoryTopics.nodes.map(({ topic }) => topic.name),
      ),
    }));
}

// Get the most common language from a list of languages
function getTopLanguage(languages: string[]) {
  const counts: Record<string, number> = {};

  for (const language of languages) {
    counts[language] = (counts[language] ?? 0) + 1;
  }

  const sorted = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);

  return sorted[0] ?? null;
}

// Get the most days in a row with a contribution
function getLongestStreak(days: number[]) {
  let longest = 0;
  let current = 0;

  for (const count of days) {
    current = count > 0 ? current + 1 : 0;
    longest = Math.max(longest, current);
  }

  return longest;
}

// Get the repo and contribution numbers for this year.
export async function getGitHubStats(): Promise<GitHubStats> {
  const year = new Date().getFullYear();
  const { user } = await fetchGitHub(STATS_QUERY, {
    yearStart: `${year}-01-01T00:00:00Z`,
  });

  // Get the repo and contribution numbers for this year.
  const repos: StatsRepo[] = user.repositories.nodes;
  const ownRepos = repos.filter((repo) => !repo.isFork);
  const calendar: ContributionCalendar =
    user.contributionsCollection.contributionCalendar;
  const days = calendar.weeks.flatMap((week) =>
    week.contributionDays.map((day) => day.contributionCount),
  );

  return {
    publicRepos: user.repositories.totalCount,
    pinnedRepos: user.pinnedItems.totalCount,
    topLanguage: getTopLanguage(
      ownRepos.flatMap((repo) => repo.primaryLanguage?.name ?? []),
    ),
    contributions: calendar.totalContributions,
    longestStreak: getLongestStreak(days),
    activeDays: days.filter((count) => count > 0).length,
  };
}
