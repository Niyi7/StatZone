import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import type { Standing } from "@shared/schema";

interface LeagueTableProps {
  competitionCode: string;
}

export default function LeagueTable({ competitionCode }: LeagueTableProps) {
  const { data: standings = [], isLoading } = useQuery<Standing[]>({
    queryKey: ["/api/standings", competitionCode],
    enabled: !!competitionCode && competitionCode !== "ALL",
  });

  const getFormBadgeVariant = (result: string) => {
    if (result === "W") return "default";
    if (result === "D") return "secondary";
    return "destructive";
  };

  if (isLoading) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">Loading standings...</p>
      </Card>
    );
  }

  if (!standings.length) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">Select a league to view standings</p>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="sticky top-0 backdrop-blur-sm bg-card/80 border-b">
            <tr className="text-xs uppercase tracking-wide text-muted-foreground">
              <th className="py-3 px-4 text-left font-semibold">#</th>
              <th className="py-3 px-4 text-left font-semibold">Team</th>
              <th className="py-3 px-4 text-center font-semibold">P</th>
              <th className="py-3 px-4 text-center font-semibold">W</th>
              <th className="py-3 px-4 text-center font-semibold">D</th>
              <th className="py-3 px-4 text-center font-semibold">L</th>
              <th className="py-3 px-4 text-center font-semibold">Pts</th>
              <th className="py-3 px-4 text-right font-semibold">Form</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((standing, index) => {
              const formArray = standing.form ? standing.form.split(',').slice(-5) : [];
              
              return (
                <tr
                  key={standing.team.id}
                  className={`border-b last:border-0 hover:bg-muted/50 ${
                    index % 2 === 0 ? "bg-muted/30" : ""
                  }`}
                  data-testid={`row-team-${index}`}
                >
                  <td className="py-3 px-4">
                    <span className="font-semibold tabular-nums" data-testid={`text-position-${index}`}>
                      {standing.position}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {standing.team.crest && (
                        <img
                          src={standing.team.crest}
                          alt={standing.team.name}
                          className="h-6 w-6 object-contain"
                        />
                      )}
                      <span className="font-medium" data-testid={`text-team-name-${index}`}>
                        {standing.team.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center tabular-nums">{standing.playedGames}</td>
                  <td className="py-3 px-4 text-center tabular-nums">{standing.won}</td>
                  <td className="py-3 px-4 text-center tabular-nums">{standing.draw}</td>
                  <td className="py-3 px-4 text-center tabular-nums">{standing.lost}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="font-semibold tabular-nums" data-testid={`text-points-${index}`}>
                      {standing.points}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-1 justify-end">
                      {formArray.map((result, i) => (
                        <Badge
                          key={i}
                          variant={getFormBadgeVariant(result)}
                          className="h-6 w-6 rounded-full p-0 flex items-center justify-center text-xs"
                        >
                          {result}
                        </Badge>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
