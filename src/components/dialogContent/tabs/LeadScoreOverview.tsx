import type React from "react";
import type { leadScoreHeaderDetails, themeTypes } from "../../../lib/utils";
import LeadScoreRing from "./LeadScoreRing";
import { useEffect, useState } from "react";
import { LeadScoreOverviewSkeleton } from "../../Skeleton/Skeleton";

interface LeadScoreOverviewProps {
  theme?: themeTypes;
  studentId: string;
  apiKey: string;
  overviewDetails?: leadScoreHeaderDetails | null;
  styles?: React.CSSProperties;
}

export default function LeadScoreOverview({
  theme = "light",
  // studentId,
  // apiKey,
  styles,
  overviewDetails,
}: LeadScoreOverviewProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [scoreOverviewDetails, setScoreOverviewDetails] =
    useState<leadScoreHeaderDetails | null>(null);

  useEffect(() => {
    if (overviewDetails) {
      setScoreOverviewDetails(overviewDetails);
    } else {
      const fetchHeaderDetails = async () => {
        return new Promise<leadScoreHeaderDetails>((resolve) => {
          setTimeout(() => {
            const randomScore = Math.floor(Math.random() * 101); // Random score between 0 and 100
            resolve({
              lead_score: randomScore,
              lead_stage: "Fresh Lead",
              conversion_chance:
                randomScore < 40 ? "low" : randomScore < 70 ? "medium" : "high",
              conversion_chance_in_percentage: randomScore - 5,
              current_status:
                randomScore < 40
                  ? "Early-Stage Lead"
                  : randomScore < 70
                  ? "Warming Up"
                  : "Ready for Follow-Up",
              last_updated: `Updated ${Math.floor(
                Math.random() * 10
              )} hours ago`,
              name: "Prilica Sharma",
              current_status_description:
                randomScore < 40
                  ? "The lead is showing growing interest. Timely follow-ups and personalized messaging can increase conversion likelihood."
                  : randomScore < 70
                  ? "The lead is showing growing interest. Timely follow-ups and personalized messaging can increase conversion likelihood."
                  : "Strong engagement signals detected. Immediate outreach is recommended to maximize conversion chances.",
            });
          }, 1000);
        });
      };

      setIsLoading(true);
      fetchHeaderDetails().then((details) => {
        setScoreOverviewDetails(details);
        setIsLoading(true);
      });
    }
  }, [overviewDetails]);

  return (
    <>
      {isLoading ? (
        <LeadScoreOverviewSkeleton theme={theme} />
      ) : (
        <div
          style={{ ...styles, gap: 25 }}
          className={`lead-score-tab-details-container ai-lead-score-${theme}`}
        >
          {/* Score visualization */}
          <div className="overview-score-card">
            <LeadScoreRing
              score={scoreOverviewDetails?.lead_score}
              scoreLabel={scoreOverviewDetails?.conversion_chance}
            />

            <div className="score-summary">
              <h3>Conversion Likelihood</h3>
              <p className="conversion-value">
                {scoreOverviewDetails?.conversion_chance_in_percentage}% chance
                of conversion
              </p>
              <p className="summary-hint">
                Predicted based on historical performance and current lead
                behavior.
              </p>
            </div>
          </div>

          {/* Insights grid */}
          <div className="overview-insights-grid">
            <div className="insight-card ai-lead-score-card">
              <p className="insight-label">Score Confidence</p>
              <p
                className={`insight-value ${scoreOverviewDetails?.conversion_chance?.toLowerCase()}`}
              >
                {scoreOverviewDetails?.conversion_chance?.toUpperCase()}
              </p>
              <p className="insight-desc">
                Model confidence based on data availability and signal strength.
              </p>
            </div>

            <div className="insight-card ai-lead-score-card">
              <p className="insight-label">Last Evaluation</p>
              <p className="insight-value neutral">
                {scoreOverviewDetails?.last_updated}
              </p>
              <p className="insight-desc">
                Score updates dynamically as new lead activity occurs.
              </p>
            </div>

            <div className="insight-card ai-lead-score-card emphasis">
              <p className="insight-label">Current Status</p>
              <p className="insight-value strong">
                {scoreOverviewDetails?.current_status}
              </p>
              <p className="insight-desc">
                {scoreOverviewDetails?.current_status_description}
              </p>
            </div>
          </div>

          {/* Footer note */}
          <div className="ai-recommended-footer">
            AI scores are probabilistic indicators and should support but not
            replace human decision-making.
          </div>
        </div>
      )}
    </>
  );
}
