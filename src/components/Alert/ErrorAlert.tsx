import { useEffect, useState, type Dispatch } from "react";

interface AlertMessageProps {
  open: boolean;
  setOpen: Dispatch<React.SetStateAction<boolean>>;
  alertType: "success" | "info" | "warning" | "error";
  alertMessage: string;
}
interface ErrorAlertProps {
  apiKey: string;
}

interface AlertIconProps {
  alertType: "success" | "info" | "warning" | "error";
}

function ErrorAlert({ apiKey }: ErrorAlertProps) {
  const [open, setOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (apiKey !== "https://www.demoapi.com") {
      setErrorMessage("API key is invalid! Please provide authorized api key.");
      setOpen(true);
    }
  }, [apiKey]);

  return (
    <AlertMessage
      alertType="error"
      alertMessage={errorMessage}
      open={open}
      setOpen={setOpen}
    />
  );
}

function AlertMessage({
  open,
  setOpen,
  alertType,
  alertMessage,
}: AlertMessageProps) {
  useEffect(() => {
    setTimeout(() => {
      setOpen(false);
    }, 6000);
  }, [setOpen]);

  return (
    <>
      <div
        style={{ display: open ? "block" : "none" }}
        className="ai-lead-score-alert-container ai-lead-score-alert-container--bottom-left"
      >
        <div
          className={`ai-lead-score-alert ai-lead-score-alert--${alertType}`}
        >
          <span className="ai-lead-score-alert__icon" aria-hidden="true">
            <AlertIcon alertType={alertType} />
          </span>

          <span className="ai-lead-score-alert__message">{alertMessage}</span>

          <button
            className="ai-lead-score-alert__close"
            aria-label="Close alert"
            onClick={() => setOpen(false)}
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
        </div>
      </div>
    </>
  );
}

function AlertIcon({ alertType }: AlertIconProps) {
  switch (alertType) {
    case "error":
      return (
        <svg viewBox="0 0 24 24">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 13h-2v-2h2v2zm0-4h-2V7h2v4z" />
        </svg>
      );
    case "success":
      return (
        <svg viewBox="0 0 24 24">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1 14-4-4 1.4-1.4L11 12.2l4.6-4.6L17 9l-6 7Z" />
        </svg>
      );
    case "info":
      return (
        <svg viewBox="0 0 24 24">
          <path d="M11 7h2V9h-2zm0 4h2v6h-2zm1-9a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" />
        </svg>
      );
    case "warning":
      return (
        <svg viewBox="0 0 24 24">
          <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
        </svg>
      );

    default:
      return null;
  }
}

export default ErrorAlert;
