import PlayerCard from '../PlayerCard';
import player1 from '@assets/generated_images/Red_team_player_headshot_f33e4e84.png';

export default function PlayerCardExample() {
  return (
    <div className="p-4">
      <PlayerCard
        name="Erling Haaland"
        club="Man City"
        image={player1}
        goals={24}
        assists={5}
        rating={8.9}
        formData={[7.5, 8.0, 8.5, 9.0, 8.8, 9.2, 8.9]}
        index={0}
      />
    </div>
  );
}
