import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PlayerCard from "@/components/PlayerCard";
import LiveMatchCard from "@/components/LiveMatchCard";
import LeagueTable from "@/components/LeagueTable";
import PerformanceChart from "@/components/PerformanceChart";
import AIInsightsPanel from "@/components/AIInsightsPanel";
import Footer from "@/components/Footer";
import { useQuery } from "@tanstack/react-query";
import type { Match } from "@shared/schema";

export default function Dashboard() {
  const [selectedLeague, setSelectedLeague] = useState("PL");

  const { data: matches = [] } = useQuery<Match[]>({
    queryKey: selectedLeague === "ALL" 
      ? ["/api/matches"] 
      : [`/api/matches/competition/${selectedLeague}`],
  });

  const { data: topScorers = [] } = useQuery<any[]>({
    queryKey: ["/api/scorers", selectedLeague],
    enabled: selectedLeague !== "ALL",
  });

  const displayedMatches = matches
    .filter(m => m.status === "IN_PLAY" || m.status === "PAUSED" || m.status === "FINISHED" || m.status === "SCHEDULED")
    .slice(0, 4);

  const displayedPlayers = topScorers.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <HeroSection selectedLeague={selectedLeague} onLeagueChange={setSelectedLeague} />

      <main className="container mx-auto px-4 md:px-8 py-8 space-y-12 max-w-[1600px]">
        {displayedPlayers.length > 0 && (
          <section>
            <div className="mb-6">
              <h2 className="font-display text-2xl font-semibold mb-2">Top Players</h2>
              <p className="text-muted-foreground">Leading goal scorers and assist providers</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayedPlayers.map((scorer: any, index: number) => (
                <PlayerCard
                  key={scorer.player.id}
                  name={scorer.player.name}
                  club={scorer.team.name}
                  nationality={scorer.player.nationality || "Unknown"}
                  goals={scorer.goals || 0}
                  assists={scorer.assists || 0}
                  index={index}
                />
              ))}
            </div>
          </section>
        )}

        {displayedMatches.length > 0 && (
          <section>
            <div className="mb-6">
              <h2 className="font-display text-2xl font-semibold mb-2">Live Matches</h2>
              <p className="text-muted-foreground">Follow the action in real-time</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {displayedMatches.map((match, index) => (
                <LiveMatchCard key={match.id} match={match} index={index} />
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <section>
              <div className="mb-6">
                <h2 className="font-display text-2xl font-semibold mb-2">League Table</h2>
                <p className="text-muted-foreground">Current standings and team form</p>
              </div>
              <LeagueTable competitionCode={selectedLeague} />
            </section>

            <section>
              <div className="mb-6">
                <h2 className="font-display text-2xl font-semibold mb-2">Performance Analytics</h2>
                <p className="text-muted-foreground">Deep dive into team and player metrics</p>
              </div>
              <PerformanceChart />
            </section>
          </div>

          <div className="lg:col-span-1">
            <section>
              <AIInsightsPanel />
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
