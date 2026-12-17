import { fetchGitHub } from "@/services/github";

// Query to get NeetCode data from the GitHub repo.
const NEETCODE_QUERY = `
  query {
    repository(owner: "CohenReiland", name: "neetcode-submissions") {
      problems: object(expression: "HEAD:Data Structures & Algorithms") {
        ... on Tree {
          entries {
            submissions: object { ... on Tree { entries { extension } } }
          }
        }
      }
      latest: object(expression: "HEAD") {
        ... on Commit {
          history(first: 1, path: "Data Structures & Algorithms") {
            nodes { committedDate }
          }
        }
      }
    }
  }
`;

type Problem = {
  submissions: { entries: { extension: string }[] };
};

export type NeetCodeStats = {
  solved: number;
  python: number;
  java: number;
  lastSolved: string;
};

// Counts the problems that have a solution in the given language
function countSolvedIn(problems: Problem[], extension: string) {
  return problems.filter(({ submissions }) =>
    submissions.entries.some((file) => file.extension === extension),
  ).length;
}

// Get how many problems I've solved and when I last solved one.
export async function getNeetCodeStats(): Promise<NeetCodeStats> {
  const { repository } = await fetchGitHub(NEETCODE_QUERY);
  const problems: Problem[] = repository.problems.entries;

  return {
    solved: problems.length,
    python: countSolvedIn(problems, ".py"),
    java: countSolvedIn(problems, ".java"),
    lastSolved: repository.latest.history.nodes[0].committedDate,
  };
}
