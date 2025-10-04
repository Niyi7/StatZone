import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PlayerCard from "@/components/PlayerCard";
import LiveMatchCard from "@/components/LiveMatchCard";
import LeagueTable from "@/components/LeagueTable";
import PerformanceChart from "@/components/PerformanceChart";
import AIInsightsPanel from "@/components/AIInsightsPanel";
import Footer from "@/components/Footer";
import { useLiveUpdates } from "@/hooks/useLiveUpdates";

import player1 from '@assets/generated_images/Red_team_player_headshot_f33e4e84.png';
import player2 from '@assets/generated_images/Blue_team_player_headshot_95ad006c.png';
import player3 from '@assets/generated_images/White_team_player_headshot_5d091ab6.png';
import player4 from '@assets/generated_images/Black_team_player_headshot_1eaa128f.png';
import redLogo from '@assets/generated_images/Red_team_logo_badge_69f01fa4.png';
import blueLogo from '@assets/generated_images/Blue_team_logo_badge_366a2fd6.png';
import yellowLogo from '@assets/generated_images/Yellow_team_logo_badge_0ebe27c6.png';
import greenLogo from '@assets/generated_images/Green_team_logo_badge_d5ff1da0.png';

const initialPlayers = [
  {
    name: "Erling Haaland",
    club: "Man City",
    image: player1,
    goals: 24,
    assists: 5,
    rating: 8.9,
    formData: [7.5, 8.0, 8.5, 9.0, 8.8, 9.2, 8.9],
  },
  {
    name: "Bukayo Saka",
    club: "Arsenal",
    image: player2,
    goals: 12,
    assists: 18,
    rating: 8.5,
    formData: [8.0, 8.2, 7.8, 8.5, 8.7, 8.4, 8.5],
  },
  {
    name: "Mohamed Salah",
    club: "Liverpool",
    image: player3,
    goals: 18,
    assists: 12,
    rating: 8.7,
    formData: [8.5, 8.8, 8.3, 8.6, 8.9, 8.7, 8.7],
  },
  {
    name: "Cole Palmer",
    club: "Chelsea",
    image: player4,
    goals: 15,
    assists: 10,
    rating: 8.3,
    formData: [7.8, 8.0, 8.2, 8.5, 8.3, 8.4, 8.3],
  },
];

const initialMatches = [
  {
    homeTeam: "Arsenal",
    awayTeam: "Chelsea",
    homeLogo: redLogo,
    awayLogo: blueLogo,
    homeScore: 2,
    awayScore: 1,
    status: "LIVE" as const,
    minute: 67,
  },
  {
    homeTeam: "Man City",
    awayTeam: "Liverpool",
    homeLogo: yellowLogo,
    awayLogo: greenLogo,
    homeScore: 1,
    awayScore: 1,
    status: "HT" as const,
  },
  {
    homeTeam: "Tottenham",
    awayTeam: "Aston Villa",
    homeLogo: blueLogo,
    awayLogo: redLogo,
    homeScore: 3,
    awayScore: 2,
    status: "LIVE" as const,
    minute: 82,
  },
  {
    homeTeam: "Newcastle",
    awayTeam: "Man United",
    homeLogo: greenLogo,
    awayLogo: yellowLogo,
    homeScore: 2,
    awayScore: 0,
    status: "FT" as const,
  },
];

export default function Dashboard() {
  const liveMatches = useLiveUpdates(initialMatches);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <HeroSection />

      <main className="container mx-auto px-4 md:px-8 py-8 space-y-12 max-w-[1600px]">
        <section>
          <div className="mb-6">
            <h2 className="font-display text-2xl font-semibold mb-2">Top Players</h2>
            <p className="text-muted-foreground">Leading goal scorers and assist providers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {initialPlayers.map((player, index) => (
              <PlayerCard key={index} {...player} index={index} />
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6">
            <h2 className="font-display text-2xl font-semibold mb-2">Live Matches</h2>
            <p className="text-muted-foreground">Follow the action in real-time</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {liveMatches.map((match, index) => (
              <LiveMatchCard key={index} {...match} index={index} />
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <section>
              <div className="mb-6">
                <h2 className="font-display text-2xl font-semibold mb-2">Premier League Table</h2>
                <p className="text-muted-foreground">Current standings and team form</p>
              </div>
              <LeagueTable />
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
