import { useEffect, useState } from "react";

interface LeadScoreRingProps {
  score: number | undefined;
  scoreLabel: string | undefined;
}
function LeadScoreRing({ score, scoreLabel }: LeadScoreRingProps) {
  const [scoreCount, setScoreCount] = useState(0);

  useEffect(() => {
    if (score) {
      for (let index = 0; index <= score; index++) {
        setScoreCount(index);
      }
    }
  }, [score]);

  return (
    <div className="score-ring">
      <svg viewBox="0 0 120 120">
        <circle className="ring-bg" cx="60" cy="60" r="52" />
        <circle
          className="ring-progress"
          cx="60"
          cy="60"
          r="52"
          style={{
            strokeDasharray: 327,
            strokeDashoffset: 327 - (327 * scoreCount) / 100,
          }}
        />
      </svg>
      <div className="ring-center">
        <span className="ring-score">{scoreCount}</span>
        <span className={`ring-label ${scoreLabel?.toLowerCase()}`}>
          {scoreLabel}
        </span>
      </div>
    </div>
  );
}

export default LeadScoreRing;
