// interface RisksTabProps {
//   risks: RiskItem[];

import { useEffect, useState } from "react";
import LeadScoreTabHeader from "./LeadScoreTabHeader";
import type { LeadScoreTabProps, TimeRangeOption } from "../../../lib/utils";
import { LeadScoreRiskSkeleton } from "../../Skeleton/Skeleton";

// }
export type RiskLevel = "high" | "medium" | "low";

export interface RiskItem {
  id: string;
  title: string;
  description: string;
  level: RiskLevel;
  impact: string;
  suggestion: string;
}

const sampleRisks: RiskItem[] = [
  {
    id: "doc_delay",
    title: "Incomplete Academic Documentation",
    description:
      "Required academic documents are pending, which may delay eligibility verification.",
    level: "high",
    impact: "May delay application processing",
    suggestion: "Follow up with the lead to complete document submission.",
  },
  {
    id: "engagement_drop",
    title: "Declining Engagement Trend",
    description:
      "Interaction frequency has decreased compared to earlier activity.",
    level: "medium",
    impact: "Reduced intent confidence",
    suggestion: "Re-engage with personalized counselling outreach.",
  },
  {
    id: "program_uncertainty",
    title: "Program Preference Unclear",
    description:
      "Multiple programs viewed without a clear preference selection.",
    level: "low",
    impact: "Minor decision friction",
    suggestion: "Assist the lead in narrowing program options.",
  },
];

export default function LeadScoreRisks({
  theme = "light", // studentId,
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
        description="Factors that could negatively impact lead conversion if not addressed."
        heading="Potential Risks"
        setValue={setValue}
        value={value}
      />

      {isLoading ? (
        <>
          <LeadScoreRiskSkeleton theme={theme} />
        </>
      ) : (
        <>
          <div className="risks-grid">
            {sampleRisks.map((risk) => (
              <div
                key={risk.id}
                className={`risk-card ai-lead-score-card ${risk.level}`}
              >
                <div className="risk-top">
                  <span className={`risk-badge ${risk.level}`}>
                    {risk.level.toUpperCase()} RISK
                  </span>
                </div>

                <h4 className="risk-title">{risk.title}</h4>
                <p className="risk-description">{risk.description}</p>

                <div className="risk-meta">
                  <div>
                    <span className="risk-label">Impact</span>
                    <span className="risk-value">{risk.impact}</span>
                  </div>

                  <div>
                    <span className="risk-label">Suggested Action</span>
                    <span className="risk-value">{risk.suggestion}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="ai-recommended-footer">
            <p>
              Addressing high and medium risks early can significantly improve
              conversion probability.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
