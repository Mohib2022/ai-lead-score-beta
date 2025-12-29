import { useEffect, useState } from "react";
import type { LeadScoreTabProps, TimeRangeOption } from "../../../lib/utils";
import LeadScoreTabHeader from "./LeadScoreTabHeader";
import { LeadScoreFactorSkeleton } from "../../Skeleton/Skeleton";

export interface FactorItem {
  id: string;
  name: string;
  impactScore: number; // positive or negative
  description: string;
}

// interface LeadScoreFactorsProps {
//   factors: FactorItem[];
// }

export default function LeadScoreFactors({
  theme = "light",
  // studentId,
  // apiKey,
  styles,
}: LeadScoreTabProps) {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [value, setValue] = useState<TimeRangeOption>("7");

  const sampleFactors: FactorItem[] = [
    {
      id: "program_match",
      name: "Program & Eligibility Match",
      impactScore: 18,
      description:
        "The lead’s academic background and selected program closely align with historical high-conversion profiles.",
    },
    {
      id: "engagement_velocity",
      name: "Engagement Velocity",
      impactScore: 12,
      description:
        "Consistent interaction with emails and program content indicates strong interest and intent.",
    },
    {
      id: "profile_completeness",
      name: "Profile Completion",
      impactScore: -6,
      description:
        "Some academic and preference details are missing, reducing confidence in eligibility assessment.",
    },
  ];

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
      {/* Header */}
      <LeadScoreTabHeader
        description=" These factors explain how different signals contributed to the final
            AI lead score."
        heading="Key Factors Influencing This Score"
        setValue={setValue}
        value={value}
      />
      {isLoading ? (
        <LeadScoreFactorSkeleton theme={theme} />
      ) : (
        <>
          {/* Factors list */}
          <div className="factors-list">
            {sampleFactors.map((factor) => {
              const isPositive = factor.impactScore >= 0;

              return (
                <div key={factor.id} className="factor-card ai-lead-score-card">
                  <div className="factor-top">
                    <div>
                      <p className="factor-title">{factor.name}</p>
                      <p className="factor-desc">{factor.description}</p>
                    </div>

                    <div className="factor-impact-visual">
                      {isPositive ? <UpTrendIcon /> : <DownTrendIcon />}
                      <span
                        className={`impact-value ${
                          isPositive ? "positive" : "negative"
                        }`}
                      >
                        {isPositive ? "+" : ""}
                        {factor.impactScore}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="ai-recommended-footer">
            Factor influence indicates relative directional impact, not
            guaranteed outcomes.
          </div>
        </>
      )}
    </div>
  );
}

export function UpTrendIcon() {
  return (
    <svg
      className="trend-icon positive"
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
    >
      <path
        d="M6 24 L14 16 L20 22 L30 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 10 H30 V16"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DownTrendIcon() {
  return (
    <svg
      className="trend-icon negative"
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
    >
      <path
        d="M6 12 L14 20 L20 14 L30 26"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 26 H30 V20"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
