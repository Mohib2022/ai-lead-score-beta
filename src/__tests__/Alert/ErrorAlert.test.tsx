import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ErrorAlert, { AlertMessage } from "../../components/Alert/ErrorAlert";

describe("ErrorAlert", () => {
  it("does not open alert when apiKey is valid", () => {
    render(<ErrorAlert apiKey="https://www.demoapi.com" />);

    expect(
      screen.queryByText(
        "API key is invalid! Please provide authorized api key."
      )
    ).not.toBeInTheDocument();
  });

  it("open alert when apiKey is invalid", () => {
    render(<ErrorAlert apiKey="invalid" />);
    const message = screen.queryByText(
      "API key is invalid! Please provide authorized api key."
    );
    expect(message).toBeInTheDocument();
    const closeBtn = screen.getByLabelText("Close alert");

    fireEvent.click(closeBtn);
  });
});

describe("AlertMessage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it("hides alert when open=false", () => {
    const setOpen = vi.fn();

    render(
      <AlertMessage
        open={false}
        setOpen={setOpen}
        alertType="success"
        alertMessage="Hidden message"
      />
    );

    const container = screen.queryByText("Hidden message");
    expect(container).not.toBeInTheDocument();
  });

  it("renders alert when open=true", () => {
    const setOpen = vi.fn();

    render(
      <AlertMessage
        open={true}
        setOpen={setOpen}
        alertType="success"
        alertMessage="Test error message"
      />
    );

    expect(screen.getByText("Test error message")).toBeInTheDocument();
  });

  it("calls setOpen(false) after 6000ms timeout", () => {
    const setOpen = vi.fn();

    render(
      <AlertMessage
        open={true}
        setOpen={setOpen}
        alertType="info"
        alertMessage="Auto close"
      />
    );

    expect(setOpen).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(6000);
    });

    expect(setOpen).toHaveBeenCalledWith(false);
  });

  it("applies correct alertType class", () => {
    const setOpen = vi.fn();

    render(
      <AlertMessage
        open={true}
        setOpen={setOpen}
        alertType="warning"
        alertMessage="Warning message"
      />
    );

    const alertBox = screen
      .getByText("Warning message")
      .closest(".ai-lead-score-alert");

    expect(alertBox).toHaveClass("ai-lead-score-alert--warning");
  });
});
