import { useState, type ComponentType } from "react";
import type { dialogWidth, themeTypes } from "../lib/utils";
import ErrorAlert from "./Alert/ErrorAlert";
import ScoreDetailsDialogContent from "./dialogContent/ScoreDetailsDialogContent";

interface LeadScoreDetailsSidebarProps {
  DialogInitiator: ComponentType<{
    onClick: () => void;
  }>;
  studentId: string;
  apiKey: string;
  sidebarTitle?: string;
  theme?: themeTypes;
  primaryColor?: string;
  sidebarWidth?: dialogWidth;
  sidebarPosition?: "left" | "right";
  styles?: React.CSSProperties;
}
function LeadScoreDetailsSidebar({
  DialogInitiator,
  studentId,
  apiKey,
  sidebarTitle,
  sidebarWidth = "lg",
  theme = "light",
  primaryColor = "#0288d1",
  sidebarPosition = "right",
  styles,
}: LeadScoreDetailsSidebarProps) {
  const [open, setOpen] = useState(false);
  if (apiKey !== "https://www.demoapi.com") {
    return <ErrorAlert apiKey={apiKey} />;
  }
  const sidebarAlignment = sidebarPosition === "right" ? "end" : "start";

  return (
    <>
      <DialogInitiator onClick={() => setOpen(true)} />
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="ai-lead-score-dialog-backdrop"
          style={{ justifyContent: `flex-${sidebarAlignment}` }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`ai-lead-score-sidebar ai-lead-score-sidebar--${sidebarWidth} ai-lead-score-${theme} ai-lead-score-sidebar--${sidebarPosition}`}
            style={styles}
          >
            <ScoreDetailsDialogContent
              dialogTitle={sidebarTitle}
              primaryColor={primaryColor}
              setOpen={setOpen}
              maxHeight="75vh"
              theme={theme}
              apiKey={apiKey}
              studentId={studentId}
            />
          </div>
        </div>
      )}
    </>
  );
}

export default LeadScoreDetailsSidebar;
