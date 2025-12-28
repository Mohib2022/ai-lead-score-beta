import React, { type ComponentType } from "react";
import ErrorAlert from "./Alert/ErrorAlert";
import type { dialogWidth, themeTypes } from "../lib/utils";
import ScoreDetailsDialogContent from "./dialogContent/ScoreDetailsDialogContent";

interface LeadScoreDetailsDialogProps {
  DialogInitiator: ComponentType<{
    onClick: () => void;
  }>;
  CustomDialog?: ComponentType<{
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    isLoading: boolean;
    leadScoreDetails: Array<{
      date: string;
      score: number;
      message: string;
    }>;
  }>;
  CustomComponent?: React.ComponentType<{
    timelineDetails: Array<{
      date: string;
      score: number;
      message: string;
    }>;
    isLoading?: boolean;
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
  CustomDialog,
  apiKey,
  studentId,
  theme = "light",
  primaryColor = "#0288d1",
  dialogTitle,
  dialogWidth = "md",
  styles,
}: LeadScoreDetailsDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState<boolean>(false);
  // const [timelineType, setTimelineType] =
  //   React.useState<timelineTypes>("table");

  const [data, setData] = React.useState<
    | []
    | Array<{
        date: string;
        score: number;
        message: string;
      }>
  >([]);

  React.useEffect(() => {
    if (open && CustomDialog) {
      // Dummy promise that returns lead score details after 1 second
      const fetchLeadScoreDetails = async () => {
        return new Promise<
          Array<{ date: string; score: number; message: string }>
        >((resolve) => {
          setTimeout(() => {
            resolve([
              {
                date: "2024-01-01",
                score: Math.floor(Math.random() * 101),
                message: "Lead score improved due to recent activity.",
              },
              {
                date: "2024-02-01",
                score: Math.floor(Math.random() * 101),
                message: "Lead score improved due payment received.",
              },
            ]);
          }, 1000);
        });
      };
      setLoading(true);
      fetchLeadScoreDetails().then((details) => {
        setLoading(false);
        setData(details);
      });
    }
  }, [open, CustomDialog]);

  if (apiKey !== "https://www.demoapi.com") {
    return <ErrorAlert apiKey={apiKey} />;
  }
  return (
    <>
      <DialogInitiator onClick={() => setOpen(true)} />
      {open && (
        <>
          {CustomDialog ? (
            <CustomDialog
              isLoading={loading}
              open={open}
              setOpen={setOpen}
              leadScoreDetails={data}
            />
          ) : (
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
          )}
        </>
      )}
    </>
  );
}

export default LeadScoreDetailsDialog;
