import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TeamData {
  position: number;
  name: string;
  logo: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  points: number;
  form: ("W" | "D" | "L")[];
}

const mockTeams: TeamData[] = [
  { position: 1, name: "Arsenal", logo: "", played: 28, won: 20, drawn: 5, lost: 3, points: 65, form: ["W", "W", "W", "D", "W"] },
  { position: 2, name: "Man City", logo: "", played: 28, won: 19, drawn: 5, lost: 4, points: 62, form: ["W", "W", "L", "W", "W"] },
  { position: 3, name: "Liverpool", logo: "", played: 28, won: 18, drawn: 6, lost: 4, points: 60, form: ["D", "W", "W", "W", "D"] },
  { position: 4, name: "Aston Villa", logo: "", played: 28, won: 17, drawn: 5, lost: 6, points: 56, form: ["W", "L", "W", "W", "W"] },
  { position: 5, name: "Tottenham", logo: "", played: 28, won: 16, drawn: 4, lost: 8, points: 52, form: ["L", "W", "D", "W", "L"] },
  { position: 6, name: "Newcastle", logo: "", played: 28, won: 14, drawn: 8, lost: 6, points: 50, form: ["D", "D", "W", "W", "D"] },
  { position: 7, name: "Man United", logo: "", played: 28, won: 14, drawn: 4, lost: 10, points: 46, form: ["W", "L", "L", "W", "D"] },
  { position: 8, name: "West Ham", logo: "", played: 28, won: 12, drawn: 7, lost: 9, points: 43, form: ["D", "W", "L", "D", "W"] },
  { position: 9, name: "Brighton", logo: "", played: 28, won: 11, drawn: 9, lost: 8, points: 42, form: ["D", "D", "W", "L", "D"] },
  { position: 10, name: "Chelsea", logo: "", played: 28, won: 11, drawn: 7, lost: 10, points: 40, form: ["L", "W", "D", "L", "W"] },
];

export default function LeagueTable() {
  const getFormBadgeVariant = (result: "W" | "D" | "L") => {
    if (result === "W") return "default";
    if (result === "D") return "secondary";
    return "destructive";
  };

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
            {mockTeams.map((team, index) => (
              <tr
                key={team.position}
                className={`border-b last:border-0 hover:bg-muted/50 ${
                  index % 2 === 0 ? "bg-muted/30" : ""
                }`}
                data-testid={`row-team-${index}`}
              >
                <td className="py-3 px-4">
                  <span className="font-semibold tabular-nums" data-testid={`text-position-${index}`}>
                    {team.position}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="font-medium" data-testid={`text-team-name-${index}`}>
                    {team.name}
                  </span>
                </td>
                <td className="py-3 px-4 text-center tabular-nums">{team.played}</td>
                <td className="py-3 px-4 text-center tabular-nums">{team.won}</td>
                <td className="py-3 px-4 text-center tabular-nums">{team.drawn}</td>
                <td className="py-3 px-4 text-center tabular-nums">{team.lost}</td>
                <td className="py-3 px-4 text-center">
                  <span className="font-semibold tabular-nums" data-testid={`text-points-${index}`}>
                    {team.points}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex gap-1 justify-end">
                    {team.form.map((result, i) => (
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
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
