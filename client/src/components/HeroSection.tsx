import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

interface League {
  name: string;
  country: string;
  active: boolean;
}

interface FeaturedMatch {
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: "LIVE" | "HT" | "FT";
  minute?: number;
}

const leagues: League[] = [
  { name: "Premier League", country: "England", active: true },
  { name: "La Liga", country: "Spain", active: false },
  { name: "Serie A", country: "Italy", active: false },
  { name: "Bundesliga", country: "Germany", active: false },
  { name: "Ligue 1", country: "France", active: false },
];

const featuredMatches: FeaturedMatch[] = [
  { homeTeam: "Arsenal", awayTeam: "Chelsea", homeScore: 2, awayScore: 1, status: "LIVE", minute: 67 },
  { homeTeam: "Man City", awayTeam: "Liverpool", homeScore: 1, awayScore: 1, status: "HT" },
];

export default function HeroSection() {
  return (
    <div className="relative w-full bg-gradient-to-b from-primary/5 to-transparent py-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="space-y-6">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {leagues.map((league) => (
              <Badge
                key={league.name}
                variant={league.active ? "default" : "secondary"}
                className="whitespace-nowrap px-4 py-2 cursor-pointer hover-elevate"
                data-testid={`badge-league-${league.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {league.name}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredMatches.map((match, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 hover-elevate" data-testid={`card-featured-match-${index}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1 text-right">
                      <h3 className="font-display text-lg font-semibold">{match.homeTeam}</h3>
                    </div>

                    <div className="flex flex-col items-center gap-2 px-8">
                      <div className="flex items-center gap-3">
                        <span className="font-display text-4xl font-bold tabular-nums" data-testid={`text-home-score-${index}`}>
                          {match.homeScore}
                        </span>
                        <span className="text-2xl text-muted-foreground">-</span>
                        <span className="font-display text-4xl font-bold tabular-nums" data-testid={`text-away-score-${index}`}>
                          {match.awayScore}
                        </span>
                      </div>
                      <Badge
                        variant={match.status === "LIVE" ? "default" : "secondary"}
                        className={match.status === "LIVE" ? "animate-pulse" : ""}
                        data-testid={`badge-status-${index}`}
                      >
                        {match.status === "LIVE" ? `${match.minute}'` : match.status}
                      </Badge>
                    </div>

                    <div className="flex-1">
                      <h3 className="font-display text-lg font-semibold">{match.awayTeam}</h3>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
