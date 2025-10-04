import LiveMatchCard from '../LiveMatchCard';
import redLogo from '@assets/generated_images/Red_team_logo_badge_69f01fa4.png';
import blueLogo from '@assets/generated_images/Blue_team_logo_badge_366a2fd6.png';

export default function LiveMatchCardExample() {
  return (
    <div className="p-4">
      <LiveMatchCard
        homeTeam="Arsenal"
        awayTeam="Chelsea"
        homeLogo={redLogo}
        awayLogo={blueLogo}
        homeScore={2}
        awayScore={1}
        status="LIVE"
        minute={67}
        index={0}
      />
    </div>
  );
}
