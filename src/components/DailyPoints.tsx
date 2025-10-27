interface DailyPointsProps {
  points: string;
}

export default function DailyPoints({ points }: DailyPointsProps) {
  return (
    <div className="daily-points">
      <div className="points-content">
        <div className="points-label">Daily Points</div>
        <div className="points-value">{points}</div>
        <div className="points-subtitle">points earned today</div>
      </div>
    </div>
  );
}
