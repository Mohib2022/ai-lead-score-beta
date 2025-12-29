import React, { type ComponentType } from "react";
import ErrorAlert from "./Alert/ErrorAlert";
import type { dialogWidth, themeTypes } from "../lib/utils";
import ScoreDetailsDialogContent from "./dialogContent/ScoreDetailsDialogContent";

interface LeadScoreDetailsDialogProps {
  DialogInitiator: ComponentType<{
    onClick: () => void;
  }>;
  studentId: string;
  apiKey: string;
  dialogTitle?: string;
  theme?: themeTypes;
  primaryColor?: string;
  dialogWidth?: dialogWidth;
  styles?: React.CSSProperties;
}

function LeadScoreDetailsDialog({
  DialogInitiator,
  apiKey,
  studentId,
  theme = "light",
  primaryColor = "#0288d1",
  dialogTitle,
  dialogWidth = "md",
  styles,
}: LeadScoreDetailsDialogProps) {
  const [open, setOpen] = React.useState(false);

  if (apiKey !== "https://www.demoapi.com") {
    return <ErrorAlert apiKey={apiKey} />;
  }
  return (
    <>
      <DialogInitiator onClick={() => setOpen(true)} />
      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            className="ai-lead-score-dialog-backdrop"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`ai-lead-score-dialog ai-lead-score-dialog--${dialogWidth} ai-lead-score-${theme}`}
              role="dialog"
              aria-modal="true"
              style={styles}
            >
              <ScoreDetailsDialogContent
                dialogTitle={dialogTitle}
                primaryColor={primaryColor}
                setOpen={setOpen}
                maxHeight="70vh"
                apiKey={apiKey}
                studentId={studentId}
                theme={theme}
              />
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default LeadScoreDetailsDialog;
