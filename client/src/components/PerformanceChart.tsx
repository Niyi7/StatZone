import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LineChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const xGData = [
  { match: "GW 23", xG: 2.1, actual: 2 },
  { match: "GW 24", xG: 1.8, actual: 1 },
  { match: "GW 25", xG: 2.5, actual: 3 },
  { match: "GW 26", xG: 1.3, actual: 0 },
  { match: "GW 27", xG: 2.8, actual: 2 },
  { match: "GW 28", xG: 2.2, actual: 3 },
];

const playerRadarData = [
  { category: "Pace", value: 88 },
  { category: "Shooting", value: 92 },
  { category: "Passing", value: 78 },
  { category: "Dribbling", value: 85 },
  { category: "Defense", value: 45 },
  { category: "Physical", value: 82 },
];

export default function PerformanceChart() {
  return (
    <Card className="p-6">
      <Tabs defaultValue="xg" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="xg" data-testid="tab-xg">Team xG Trend</TabsTrigger>
          <TabsTrigger value="player" data-testid="tab-player">Player Stats</TabsTrigger>
        </TabsList>

        <TabsContent value="xg" className="space-y-4">
          <div>
            <h3 className="font-display text-lg font-semibold mb-2">Expected Goals vs Actual</h3>
            <p className="text-sm text-muted-foreground">Last 6 matches performance analysis</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={xGData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="match"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem",
                  }}
                  labelStyle={{ color: "hsl(var(--foreground))" }}
                />
                <Line
                  type="monotone"
                  dataKey="xG"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--chart-1))", r: 5 }}
                  name="Expected Goals"
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--chart-2))", r: 5 }}
                  name="Actual Goals"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>

        <TabsContent value="player" className="space-y-4">
          <div>
            <h3 className="font-display text-lg font-semibold mb-2">Player Attribute Radar</h3>
            <p className="text-sm text-muted-foreground">Comprehensive skill analysis</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={playerRadarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis
                  dataKey="category"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={10}
                />
                <Radar
                  name="Stats"
                  dataKey="value"
                  stroke="hsl(var(--chart-1))"
                  fill="hsl(var(--chart-1))"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
