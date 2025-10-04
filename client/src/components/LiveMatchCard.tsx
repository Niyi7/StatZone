import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface LiveMatchCardProps {
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
  homeScore: number;
  awayScore: number;
  status: "LIVE" | "HT" | "FT";
  minute?: number;
  index: number;
}

export default function LiveMatchCard({
  homeTeam,
  awayTeam,
  homeLogo,
  awayLogo,
  homeScore,
  awayScore,
  status,
  minute,
  index,
}: LiveMatchCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="p-6 hover-elevate" data-testid={`card-match-${index}`}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <img
              src={homeLogo}
              alt={homeTeam}
              className="h-12 w-12 object-contain"
            />
            <span className="font-medium text-lg" data-testid={`text-home-team-${index}`}>
              {homeTeam}
            </span>
          </div>

          <div className="flex flex-col items-center gap-2 min-w-[100px]">
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-bold tabular-nums" data-testid={`text-home-score-${index}`}>
                {homeScore}
              </span>
              <span className="text-xl text-muted-foreground">-</span>
              <span className="font-display text-3xl font-bold tabular-nums" data-testid={`text-away-score-${index}`}>
                {awayScore}
              </span>
            </div>
            <Badge
              variant={status === "LIVE" ? "default" : "secondary"}
              className={`${status === "LIVE" ? "animate-pulse bg-chart-2" : ""}`}
              data-testid={`badge-match-status-${index}`}
            >
              {status === "LIVE" && minute ? `${minute}'` : status}
            </Badge>
          </div>

          <div className="flex items-center gap-3 flex-1 justify-end">
            <span className="font-medium text-lg text-right" data-testid={`text-away-team-${index}`}>
              {awayTeam}
            </span>
            <img
              src={awayLogo}
              alt={awayTeam}
              className="h-12 w-12 object-contain"
            />
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
