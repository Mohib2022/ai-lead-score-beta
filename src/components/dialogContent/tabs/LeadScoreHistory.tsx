import { useEffect, useState } from "react";
import type { LeadScoreTabProps, TimeRangeOption } from "../../../lib/utils";
import LeadScoreTabHeader from "./LeadScoreTabHeader";
import { LeadScoreHistorySkeleton } from "../../Skeleton/Skeleton";

export interface ScoreHistoryItem {
  id: string;
  score: number;
  delta: number; // + / -
  label: string;
  reason: string;
  timestamp: string;
}

// interface HistoryTabProps {
//   history: ScoreHistoryItem[];
// }

const sampleHistory: ScoreHistoryItem[] = [
  {
    id: "score_1",
    score: 82,
    delta: 6,
    label: "Engagement Increase",
    reason:
      "Lead interacted with program recommendations and uploaded documents.",
    timestamp: "Today, 2 hours ago",
  },
  {
    id: "score_2",
    score: 76,
    delta: +4,
    label: "Positive Email Interaction",
    reason: "Clicked on counselling email and viewed program details.",
    timestamp: "Yesterday",
  },
  {
    id: "score_3",
    score: 72,
    delta: -3,
    label: "Short Inactivity Period",
    reason: "No activity detected for several consecutive days.",
    timestamp: "4 days ago",
  },
];

export default function LeadScoreHistory({
  theme = "light",
  // studentId,
  // apiKey,
  styles,
}: LeadScoreTabProps) {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [value, setValue] = useState<TimeRangeOption>("7");

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, [value]);

  return (
    <div
      style={styles}
      className={`lead-score-tab-details-container ai-lead-score-${theme}`}
    >
      <LeadScoreTabHeader
        description="AI score changes over time based on detected signals and behaviors."
        heading="Score History"
        setValue={setValue}
        value={value}
      />

      {isLoading ? (
        <LeadScoreHistorySkeleton theme={theme} />
      ) : (
        <>
          <div className="history-timeline">
            {sampleHistory.map((item, index) => (
              <div key={item.id} className="history-item">
                {/* Timeline rail */}
                <div className="history-rail">
                  <span
                    className={`history-dot ${
                      item.delta >= 0 ? "positive" : "negative"
                    } ${index === 0 ? "pulse" : ""}`}
                  />

                  <span className="history-line" />
                </div>

                {/* Content */}
                <div className="history-content ai-lead-score-card">
                  <div className="history-top">
                    <span className="history-score">{item.score}</span>

                    <span
                      className={`history-delta ${
                        item.delta >= 0 ? "positive" : "negative"
                      }`}
                    >
                      {item.delta > 0 ? "+" : ""}
                      {item.delta}
                    </span>

                    <span className="history-time">{item.timestamp}</span>
                  </div>

                  <h4 className="history-label">{item.label}</h4>
                  <p className="history-reason">{item.reason}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="ai-recommended-footer">
            <p>
              Score adjustments reflect cumulative behavioral and system-driven
              signals over time.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
