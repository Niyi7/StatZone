import type { Match, Player, Standing, Competition } from "@shared/schema";

const API_KEY = process.env.FOOTBALL_DATA_API_KEY;
const BASE_URL = "https://api.football-data.org/v4";

async function fetchFromAPI(endpoint: string) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "X-Auth-Token": API_KEY || "",
    },
  });

  if (!response.ok) {
    throw new Error(`Football API Error: ${response.statusText}`);
  }

  return response.json();
}

export async function getMatches(date?: string): Promise<Match[]> {
  try {
    const dateParam = date || new Date().toISOString().split('T')[0];
    const data = await fetchFromAPI(`/matches?date=${dateParam}`);
    return data.matches || [];
  } catch (error) {
    console.error("Error fetching matches:", error);
    return [];
  }
}

export async function getMatchesByCompetition(competitionCode: string): Promise<Match[]> {
  try {
    const data = await fetchFromAPI(`/competitions/${competitionCode}/matches`);
    return data.matches || [];
  } catch (error) {
    console.error("Error fetching competition matches:", error);
    return [];
  }
}

export async function getStandings(competitionCode: string): Promise<Standing[]> {
  try {
    const data = await fetchFromAPI(`/competitions/${competitionCode}/standings`);
    const standings = data.standings?.[0]?.table || [];
    return standings;
  } catch (error) {
    console.error("Error fetching standings:", error);
    return [];
  }
}

export async function getTopScorers(competitionCode: string): Promise<any[]> {
  try {
    const data = await fetchFromAPI(`/competitions/${competitionCode}/scorers`);
    return data.scorers || [];
  } catch (error) {
    console.error("Error fetching top scorers:", error);
    return [];
  }
}

export async function getCompetitions(): Promise<Competition[]> {
  try {
    const data = await fetchFromAPI("/competitions");
    return data.competitions || [];
  } catch (error) {
    console.error("Error fetching competitions:", error);
    return [];
  }
}

export async function getTeam(teamId: number) {
  try {
    const data = await fetchFromAPI(`/teams/${teamId}`);
    return data;
  } catch (error) {
    console.error("Error fetching team:", error);
    return null;
  }
}
