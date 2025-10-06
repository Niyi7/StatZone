import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import type { Match } from "@shared/schema";

interface LiveMatchCardProps {
  match: Match;
  index: number;
}

export default function LiveMatchCard({ match, index }: LiveMatchCardProps) {
  const getStatusDisplay = () => {
    if (match.status === "IN_PLAY") return "LIVE";
    if (match.status === "PAUSED") return "HT";
    if (match.status === "FINISHED") return "FT";
    if (match.status === "SCHEDULED") return new Date(match.utcDate).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    return match.status;
  };

  const isLive = match.status === "IN_PLAY";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="p-6 hover-elevate" data-testid={`card-match-${index}`}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            {match.homeTeam.crest && (
              <img
                src={match.homeTeam.crest}
                alt={match.homeTeam.name}
                className="h-12 w-12 object-contain"
              />
            )}
            <span className="font-medium text-lg" data-testid={`text-home-team-${index}`}>
              {match.homeTeam.name}
            </span>
          </div>

          <div className="flex flex-col items-center gap-2 min-w-[100px]">
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-bold tabular-nums" data-testid={`text-home-score-${index}`}>
                {match.score.fullTime.home ?? 0}
              </span>
              <span className="text-xl text-muted-foreground">-</span>
              <span className="font-display text-3xl font-bold tabular-nums" data-testid={`text-away-score-${index}`}>
                {match.score.fullTime.away ?? 0}
              </span>
            </div>
            <Badge
              variant={isLive ? "default" : "secondary"}
              className={isLive ? "animate-pulse bg-chart-2" : ""}
              data-testid={`badge-match-status-${index}`}
            >
              {getStatusDisplay()}
            </Badge>
          </div>

          <div className="flex items-center gap-3 flex-1 justify-end">
            <span className="font-medium text-lg text-right" data-testid={`text-away-team-${index}`}>
              {match.awayTeam.name}
            </span>
            {match.awayTeam.crest && (
              <img
                src={match.awayTeam.crest}
                alt={match.awayTeam.name}
                className="h-12 w-12 object-contain"
              />
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
