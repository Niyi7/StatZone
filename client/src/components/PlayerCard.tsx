import { Card } from "@/components/ui/card";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

interface PlayerCardProps {
  name: string;
  club: string;
  image: string;
  goals: number;
  assists: number;
  rating: number;
  formData: number[];
  index: number;
}

export default function PlayerCard({
  name,
  club,
  image,
  goals,
  assists,
  rating,
  formData,
  index,
}: PlayerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="overflow-hidden hover-elevate cursor-pointer" data-testid={`card-player-${index}`}>
        <div className="relative aspect-square">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
            <h3 className="font-display text-lg font-semibold text-white" data-testid={`text-player-name-${index}`}>
              {name}
            </h3>
            <p className="text-sm text-white/80">{club}</p>
          </div>
        </div>

        <div className="p-4 space-y-3">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-2xl font-display font-semibold tabular-nums" data-testid={`text-goals-${index}`}>
                {goals}
              </p>
              <p className="text-xs text-muted-foreground">Goals</p>
            </div>
            <div>
              <p className="text-2xl font-display font-semibold tabular-nums" data-testid={`text-assists-${index}`}>
                {assists}
              </p>
              <p className="text-xs text-muted-foreground">Assists</p>
            </div>
            <div>
              <p className="text-2xl font-display font-semibold tabular-nums" data-testid={`text-rating-${index}`}>
                {rating}
              </p>
              <p className="text-xs text-muted-foreground">Rating</p>
            </div>
          </div>

          <div className="h-12">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={formData.map((value, i) => ({ value, index: i }))}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
