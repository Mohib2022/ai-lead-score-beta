import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import LeadScoreOverview from "./tabs/LeadScoreOverview";
import LeadScoreFactors from "./tabs/LeadScoreFactors";
import LeadScoreSignals from "./tabs/LeadScoreSignals";
import LeadScoreRisks from "./tabs/LeadScoreRisks";
import LeadScoreRecommendations from "./tabs/LeadScoreRecommendations";
import LeadScoreHistory from "./tabs/LeadScoreHistory";
import type { leadScoreHeaderDetails, themeTypes } from "../../lib/utils";
import Skeleton, { LeadScoreOverviewSkeleton } from "../Skeleton/Skeleton";

const TABS = [
  "Overview",
  "Factors",
  "Signals",
  "Risks",
  "Recommendations",
  "History",
] as const;

type TabType = (typeof TABS)[number];

interface ScoreDetailsDialogContentProps {
  dialogTitle?: string;
  primaryColor?: string;
  setOpen: Dispatch<SetStateAction<boolean>>;
  maxHeight?: string;
  theme?: themeTypes;
  studentId: string;
  apiKey: string;
}

function ScoreDetailsDialogContent({
  dialogTitle,
  primaryColor,
  setOpen,
  maxHeight = "90vh",
  theme,
  studentId,
  apiKey,
}: ScoreDetailsDialogContentProps) {
  const [headerDetails, setHeaderDetails] =
    useState<leadScoreHeaderDetails | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [activeTab, setActiveTab] = useState<TabType>("Overview");

  const tabsRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fetchHeaderDetails = async () => {
      return new Promise<leadScoreHeaderDetails>((resolve) => {
        setTimeout(() => {
          const randomScore = Math.floor(Math.random() * 101); // Random score between 1 and 100
          resolve({
            lead_score: randomScore,
            lead_stage: "Fresh Lead",
            conversion_chance:
              randomScore < 40 ? "low" : randomScore < 70 ? "medium" : "high",
            conversion_chance_in_percentage: randomScore,
            current_status:
              randomScore < 40
                ? "Early-Stage Lead"
                : randomScore < 70
                ? "Warming Up"
                : "Ready for Follow-Up",
            last_updated: `Updated ${Math.floor(Math.random() * 10)} hours ago`,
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
      setHeaderDetails(details);
      setIsLoading(false);
    });
  }, []);
  useEffect(() => {
    if (!tabsRef.current || !indicatorRef.current) return;

    const activeButton = tabsRef.current.querySelector<HTMLButtonElement>(
      `.lead-score-tab[data-tab="${activeTab}"]`
    );

    if (!activeButton) return;

    const { offsetLeft, offsetWidth } = activeButton;

    indicatorRef.current.style.transform = `translateX(${offsetLeft}px)`;
    indicatorRef.current.style.width = `${offsetWidth}px`;

    /* 🔹 Smoothly scroll active tab into view */
    activeButton.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeTab]);

  return (
    <div className="lead-score-dialog-header">
      {/* Header */}
      <div className="lead-score-header-top">
        <div>
          <h2 style={{ color: primaryColor }} className="lead-score-title">
            {" "}
            {dialogTitle || "AI Lead Score"}{" "}
          </h2>
          <p className="lead-score-subtitle">
            {isLoading ? (
              <>
                <Skeleton theme={theme} width={80} height={20} />{" "}
                <Skeleton theme={theme} width={80} height={20} />
              </>
            ) : (
              <>
                {headerDetails?.name}
                <span className="dot">•</span> {headerDetails?.lead_stage}
              </>
            )}
          </p>
        </div>
        <div>
          <button
            onClick={() => setOpen(false)}
            className="ai-lead-score-dialog__close"
            aria-label="Close dialog"
            title="Close"
            style={{ textAlign: "right" }}
          >
            <svg
              viewBox="0 0 24 24"
              width={24}
              height={24}
              stroke="currentColor"
              strokeWidth={2}
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
          <div className="lead-score-badge">
            {isLoading ? (
              <>
                <Skeleton
                  theme={theme}
                  height={30}
                  width={30}
                  variant="circular"
                />
                <Skeleton theme={theme} height={25} width={50} />
                <Skeleton theme={theme} height={20} width={100} />
              </>
            ) : (
              <>
                <span className="score-value">{headerDetails?.lead_score}</span>
                <span
                  className={`score-label ${headerDetails?.conversion_chance}`}
                >
                  {headerDetails?.conversion_chance}
                </span>
                <span className="score-updated">
                  {headerDetails?.last_updated}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Tabs : TODO (Need to create a function for this, so that user can import it anywhere in the project)*/}
      <div className="lead-score-tabs-wrapper">
        <div className="lead-score-tabs" ref={tabsRef}>
          {TABS.map((tab) => (
            <button
              key={tab}
              data-tab={tab}
              className={`lead-score-tab ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}

          {/* Sliding indicator */}
          <div ref={indicatorRef} className="tab-indicator" />
        </div>
      </div>
      <div
        style={{ maxHeight: maxHeight }}
        className="lead-score-dialog-content-container"
      >
        {activeTab === "Overview" && (
          <>
            {isLoading ? (
              <LeadScoreOverviewSkeleton theme={theme} />
            ) : (
              <LeadScoreOverview
                theme={theme}
                overviewDetails={headerDetails}
                apiKey={apiKey}
                studentId={studentId}
              />
            )}
          </>
        )}
        {activeTab === "Factors" && (
          <LeadScoreFactors
            apiKey={apiKey}
            studentId={studentId}
            theme={theme}
          />
        )}
        {activeTab === "Signals" && (
          <LeadScoreSignals
            apiKey={apiKey}
            studentId={studentId}
            theme={theme}
          />
        )}
        {activeTab === "Risks" && (
          <LeadScoreRisks apiKey={apiKey} studentId={studentId} theme={theme} />
        )}
        {activeTab === "Recommendations" && (
          <LeadScoreRecommendations
            apiKey={apiKey}
            studentId={studentId}
            theme={theme}
          />
        )}
        {activeTab === "History" && (
          <LeadScoreHistory
            apiKey={apiKey}
            studentId={studentId}
            theme={theme}
          />
        )}
      </div>
    </div>
  );
}

export default ScoreDetailsDialogContent;
