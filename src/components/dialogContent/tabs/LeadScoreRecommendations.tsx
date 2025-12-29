import { useEffect, useState } from "react";
import type { LeadScoreTabProps, TimeRangeOption } from "../../../lib/utils";
import LeadScoreTabHeader from "./LeadScoreTabHeader";
import { LeadScoreRecommendationSkeleton } from "../../Skeleton/Skeleton";

export type RecommendationPriority = "primary" | "secondary" | "optional";

export interface RecommendationItem {
  id: string;
  title: string;
  description: string;
  priority: RecommendationPriority;
  rationale: string;
  expectedImpact: string;
}

// interface RecommendationsTabProps {
//   recommendations: RecommendationItem[];
// }

const sampleRecommendations: RecommendationItem[] = [
  {
    id: "follow_up_call",
    title: "Schedule a Counselling Call",
    description:
      "Reach out to discuss program fit and next steps while engagement is high.",
    priority: "primary",
    rationale:
      "Recent positive engagement signals indicate readiness for direct interaction.",
    expectedImpact: "Increases conversion likelihood in the next 48 hours",
  },
  {
    id: "doc_reminder",
    title: "Send Document Completion Reminder",
    description: "Nudge the lead to upload pending academic documents.",
    priority: "secondary",
    rationale:
      "Incomplete documentation is currently blocking application progress.",
    expectedImpact: "Reduces application delay risk",
  },
  {
    id: "program_shortlist",
    title: "Assist in Program Shortlisting",
    description:
      "Help the lead narrow down preferred programs based on eligibility.",
    priority: "optional",
    rationale: "Multiple program views detected without a clear preference.",
    expectedImpact: "Improves decision clarity",
  },
];

export default function LeadScoreRecommendations({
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
        description="Suggested actions to improve conversion probability for this lead."
        heading="AI Recommendations"
        setValue={setValue}
        value={value}
      />
      {isLoading ? (
        <LeadScoreRecommendationSkeleton theme={theme} />
      ) : (
        <>
          <div className="recommendations-list">
            {sampleRecommendations.map((rec) => (
              <div
                key={rec.id}
                className={`recommendation-row ai-lead-score-card ${rec.priority}`}
              >
                <div className="rec-main">
                  <div className="rec-title-row">
                    <h4>{rec.title}</h4>
                    <span className={`rec-priority ${rec.priority}`}>
                      {rec.priority.toUpperCase()}
                    </span>
                  </div>

                  <p className="rec-description">{rec.description}</p>
                </div>

                <div className="rec-meta">
                  <div>
                    <span className="rec-label">Why this matters</span>
                    <p>{rec.rationale}</p>
                  </div>

                  <div>
                    <span className="rec-label">Expected impact</span>
                    <p>{rec.expectedImpact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="ai-recommended-footer">
            <p>
              Recommendations are prioritized based on real-time engagement,
              historical conversion patterns, and current risk signals.
            </p>
          </div>
        </>
      )}
    </div>
  );
}
