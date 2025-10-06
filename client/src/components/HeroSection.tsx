import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import type { Competition, Match } from "@shared/schema";

interface HeroSectionProps {
  selectedLeague: string;
  onLeagueChange: (code: string) => void;
}

export default function HeroSection({ selectedLeague, onLeagueChange }: HeroSectionProps) {
  const { data: competitions = [] } = useQuery<Competition[]>({
    queryKey: ["/api/competitions"],
  });

  const { data: todayMatches = [] } = useQuery<Match[]>({
    queryKey: ["/api/matches"],
  });

  const liveMatches = todayMatches
    .filter(m => m.status === "IN_PLAY" || m.status === "PAUSED")
    .slice(0, 2);

  const getMatchStatus = (match: Match) => {
    if (match.status === "IN_PLAY") return "LIVE";
    if (match.status === "PAUSED") return "HT";
    if (match.status === "FINISHED") return "FT";
    return match.status;
  };

  return (
    <div className="relative w-full bg-gradient-to-b from-primary/5 to-transparent py-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="space-y-6">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <Badge
              variant={selectedLeague === "ALL" ? "default" : "secondary"}
              className="whitespace-nowrap px-4 py-2 cursor-pointer hover-elevate"
              onClick={() => onLeagueChange("ALL")}
              data-testid="badge-league-all"
            >
              All Leagues
            </Badge>
            {competitions.map((league) => (
              <Badge
                key={league.code}
                variant={selectedLeague === league.code ? "default" : "secondary"}
                className="whitespace-nowrap px-4 py-2 cursor-pointer hover-elevate"
                onClick={() => onLeagueChange(league.code)}
                data-testid={`badge-league-${league.code.toLowerCase()}`}
              >
                {league.name}
              </Badge>
            ))}
          </div>

          {liveMatches.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {liveMatches.map((match, index) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 hover-elevate" data-testid={`card-featured-match-${index}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1 text-right">
                        <h3 className="font-display text-lg font-semibold">{match.homeTeam.name}</h3>
                      </div>

                      <div className="flex flex-col items-center gap-2 px-8">
                        <div className="flex items-center gap-3">
                          <span className="font-display text-4xl font-bold tabular-nums" data-testid={`text-home-score-${index}`}>
                            {match.score.fullTime.home ?? 0}
                          </span>
                          <span className="text-2xl text-muted-foreground">-</span>
                          <span className="font-display text-4xl font-bold tabular-nums" data-testid={`text-away-score-${index}`}>
                            {match.score.fullTime.away ?? 0}
                          </span>
                        </div>
                        <Badge
                          variant={match.status === "IN_PLAY" ? "default" : "secondary"}
                          className={match.status === "IN_PLAY" ? "animate-pulse" : ""}
                          data-testid={`badge-status-${index}`}
                        >
                          {getMatchStatus(match)}
                        </Badge>
                      </div>

                      <div className="flex-1">
                        <h3 className="font-display text-lg font-semibold">{match.awayTeam.name}</h3>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
