const GARMIN_API = "https://personal.connectapi.garmin.com";
const PAGE_SIZE = 99;

export type GarminRun = {
  startTimeLocal: string;
  distance: number;
  movingDuration: number;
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

    // Keep time, distance, and moving duration for each run
    for (const { startTimeLocal, distance, movingDuration } of page) {
      runs.push({ startTimeLocal, distance, movingDuration });
    }
  } while (page.length === PAGE_SIZE);

  return runs;
}
