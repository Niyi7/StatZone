import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getMatches, getMatchesByCompetition, getStandings, getTopScorers, getCompetitions } from "./football-api";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/competitions", async (req, res) => {
    try {
      const competitions = await getCompetitions();
      const featured = competitions.filter(comp => 
        ['PL', 'PD', 'SA', 'BL1', 'FL1'].includes(comp.code)
      );
      res.json(featured);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch competitions" });
    }
  });

  app.get("/api/matches", async (req, res) => {
    try {
      const { date } = req.query;
      const matches = await getMatches(date as string);
      res.json(matches);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch matches" });
    }
  });

  app.get("/api/matches/competition/:code", async (req, res) => {
    try {
      const matches = await getMatchesByCompetition(req.params.code);
      res.json(matches);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch competition matches" });
    }
  });

  app.get("/api/standings/:code", async (req, res) => {
    try {
      const standings = await getStandings(req.params.code);
      res.json(standings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch standings" });
    }
  });

  app.get("/api/scorers/:code", async (req, res) => {
    try {
      const scorers = await getTopScorers(req.params.code);
      res.json(scorers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch scorers" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
