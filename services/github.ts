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

type GitHubRepo = {
  name: string;
  description: string | null;
  url: string;
  pushedAt: string;
  isPrivate: boolean;
  primaryLanguage: { name: string; color: string } | null;
  repositoryTopics: { nodes: { topic: { name: string } }[] };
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
  const response = await fetch(GITHUB_API, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    },
    body: JSON.stringify({ query: PINNED_REPOS_QUERY }),
    next: { revalidate: ONE_HOUR },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch pinned repos (${response.status})`);
  }

  const { data, errors } = await response.json();

  // GitHub reports query errors
  if (errors) {
    throw new Error(`Failed to fetch pinned repos (${errors[0].message})`);
  }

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
