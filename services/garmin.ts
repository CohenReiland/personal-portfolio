import { unstable_cache } from "next/cache";

const GARMIN_API = "https://personal.connectapi.garmin.com";
const PAGE_SIZE = 99;
const METERS_PER_MILE = 1609.344;
const ONE_DAY = 60 * 60 * 24;

export type GarminRun = {
  startTimeLocal: string;
  distance: number;
  duration: number;
  movingDuration?: number;
  // Fastest time in seconds for each distance, missing if the run was shorter
  fastestSplit_5000?: number;
  fastestSplit_10000?: number;
  fastestSplit_21098?: number;
  fastestSplit_42195?: number;
};

export type RunTotals = {
  runs: number;
  miles: number;
  seconds: number;
};

// Times are in seconds
export type RunRecords = {
  fiveK: number | null;
  tenK: number | null;
  half: number | null;
  marathon: number | null;
  longestRun: { miles: number; seconds: number; date: string } | null;
};

export type RunningStats = {
  year: number;
  thisYear: RunTotals;
  lifetime: RunTotals;
  records: RunRecords;
};

// Use the api key to get a token to access the Garmin API.
async function getAccessToken() {
  const response = await fetch(
    `${GARMIN_API}/personalapitoken-service/personal-api/personal-api-key/token`,
    {
      method: "POST",
      headers: {
        Authorization: `ApiKey ${process.env.GARMIN_PERSONAL_API_KEY}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to get Garmin token (${response.status})`);
  }

  // The token comes back as text
  return response.text();
}

// Loads a single page of runs, starting at the given index.
async function getRunPage(
  accessToken: string,
  start: number,
): Promise<GarminRun[]> {
  const response = await fetch(
    `${GARMIN_API}/activitylist-service/activities/search/activities?activityType=running&start=${start}&limit=${PAGE_SIZE}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch Garmin runs (${response.status})`);
  }

  return response.json();
}

// Loads every run until we have all the runs
export async function getRuns(): Promise<GarminRun[]> {
  const accessToken = await getAccessToken();
  const runs: GarminRun[] = [];
  let page: GarminRun[];

  do {
    page = await getRunPage(accessToken, runs.length);

    // Keep only the fields we need for each run
    for (const run of page) {
      runs.push({
        startTimeLocal: run.startTimeLocal,
        distance: run.distance,
        duration: run.duration,
        movingDuration: run.movingDuration,
        fastestSplit_5000: run.fastestSplit_5000,
        fastestSplit_10000: run.fastestSplit_10000,
        fastestSplit_21098: run.fastestSplit_21098,
        fastestSplit_42195: run.fastestSplit_42195,
      });
    }
  } while (page.length === PAGE_SIZE);

  return runs;
}

function addUpRuns(runs: GarminRun[]): RunTotals {
  let meters = 0;
  let seconds = 0;

  for (const run of runs) {
    meters += run.distance;
    seconds += run.movingDuration ?? run.duration;
  }

  return { runs: runs.length, miles: meters / METERS_PER_MILE, seconds };
}

// Get the fastest time for each distance
function getFastest(times: (number | null | undefined)[]) {
  const finished = times.filter((time) => time != null);

  return finished.length > 0 ? Math.min(...finished) : null;
}

function getLongestRun(runs: GarminRun[]) {
  if (runs.length === 0) return null;

  const longest = runs.reduce((best, run) =>
    run.distance > best.distance ? run : best,
  );

  return {
    miles: longest.distance / METERS_PER_MILE,
    seconds: longest.duration,
    date: longest.startTimeLocal,
  };
}

// Get the fastest times for each distance and the longest run
function getRecords(runs: GarminRun[]): RunRecords {
  return {
    fiveK: getFastest(runs.map((run) => run.fastestSplit_5000)),
    tenK: getFastest(runs.map((run) => run.fastestSplit_10000)),
    half: getFastest(runs.map((run) => run.fastestSplit_21098)),
    marathon: getFastest(runs.map((run) => run.fastestSplit_42195)),
    longestRun: getLongestRun(runs),
  };
}

// Totals for this year, lifetime, and records
export const getRunningStats = unstable_cache(
  async (): Promise<RunningStats> => {
    const runs = await getRuns();
    const year = new Date().getFullYear();
    const runsThisYear = runs.filter((run) =>
      run.startTimeLocal.startsWith(`${year}-`),
    );

    return {
      year,
      thisYear: addUpRuns(runsThisYear),
      lifetime: addUpRuns(runs),
      records: getRecords(runs),
    };
  },
  ["garmin-running-stats"],
  { revalidate: ONE_DAY },
);
