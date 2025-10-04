import { Card } from "@/components/ui/card";
import { Sparkles, TrendingUp, TrendingDown, Target } from "lucide-react";
import { motion } from "framer-motion";

interface Insight {
  icon: typeof Sparkles;
  title: string;
  description: string;
  trend?: "up" | "down";
}

const insights: Insight[] = [
  {
    icon: TrendingDown,
    title: "Chelsea Underperforming xG",
    description: "Chelsea's expected goals (xG) trend suggests underperformance by 18% over the last 5 matches. Finishing accuracy needs improvement.",
    trend: "down",
  },
  {
    icon: TrendingUp,
    title: "Arsenal's Defensive Strength",
    description: "Arsenal has conceded 40% fewer chances from open play compared to league average. Their high defensive line is proving effective.",
    trend: "up",
  },
  {
    icon: Target,
    title: "Haaland's Shot Conversion",
    description: "Erling Haaland is converting shots at 32% rate, 12% above the league average for strikers. Elite finishing on display.",
    trend: "up",
  },
];

export default function AIInsightsPanel() {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="h-6 w-6 text-primary" />
        <h2 className="font-display text-2xl font-semibold">AI Insights</h2>
      </div>

      <div className="space-y-4">
        {insights.map((insight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="p-4 border-l-4 border-l-primary" data-testid={`card-insight-${index}`}>
              <div className="flex gap-3">
                <div className="flex-shrink-0">
                  <div className={`p-2 rounded-lg ${
                    insight.trend === "up" ? "bg-primary/10" : 
                    insight.trend === "down" ? "bg-destructive/10" : 
                    "bg-chart-2/10"
                  }`}>
                    <insight.icon className={`h-5 w-5 ${
                      insight.trend === "up" ? "text-primary" : 
                      insight.trend === "down" ? "text-destructive" : 
                      "text-chart-2"
                    }`} />
                  </div>
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className="font-display font-semibold" data-testid={`text-insight-title-${index}`}>
                    {insight.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
