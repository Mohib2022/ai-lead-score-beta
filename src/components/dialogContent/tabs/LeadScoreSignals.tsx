import { useEffect, useState } from "react";
import type { LeadScoreTabProps, TimeRangeOption } from "../../../lib/utils";
import LeadScoreTabHeader from "./LeadScoreTabHeader";
import { LeadScoreSignalSkeleton } from "../../Skeleton/Skeleton";

export type SignalType = "positive" | "negative" | "neutral";

export interface SignalItem {
  id: string;
  title: string;
  description: string;
  type: SignalType;
  timestamp: string;
}

// interface SignalsTabProps {
//   signals: SignalItem[];
// }

const sampleSignals: SignalItem[] = [
  {
    id: "email_click",
    title: "Email Interaction Detected",
    description:
      "The lead clicked on a program recommendation email and spent time reviewing course details.",
    type: "positive",
    timestamp: "2 hours ago",
  },
  {
    id: "document_upload",
    title: "Academic Documents Uploaded",
    description:
      "Uploaded transcripts and certificates, increasing eligibility confidence.",
    type: "positive",
    timestamp: "Yesterday",
  },
  {
    id: "inactive_period",
    title: "Short Inactivity Window",
    description: "No platform interaction detected for 5 consecutive days.",
    type: "negative",
    timestamp: "4 days ago",
  },
];

export default function LeadScoreSignals({
  theme = "light",
  // studentId,
  // apiKey,
  styles,
}: LeadScoreTabProps) {
  const [value, setValue] = useState<TimeRangeOption>("7");
  const [isLoading, setIsLoading] = useState<boolean>(false);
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
        description="Behavioral and system-generated signals detected for this lead."
        heading="Recent AI Signals"
        setValue={setValue}
        value={value}
      />
      {isLoading ? (
        <LeadScoreSignalSkeleton theme={theme} />
      ) : (
        <>
          <div className="signals-list">
            {sampleSignals.map((signal) => (
              <div
                key={signal.id}
                className={`signal-card ai-lead-score-card ${signal.type}`}
              >
                <div className="signal-indicator" />

                <div className="signal-content">
                  <div className="signal-title-row">
                    <h4>{signal.title}</h4>
                    <span className="signal-time">{signal.timestamp}</span>
                  </div>

                  <p className="signal-description">{signal.description}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="ai-recommended-footer">
            Recent activity indicates{" "}
            <strong>stable engagement with positive momentum</strong>.
          </p>
        </>
      )}
    </div>
  );
}
