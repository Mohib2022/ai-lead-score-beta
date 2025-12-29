import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LeadScoreDetailsDialog from "../components/LeadScoreDetailsDialog";

/* ------------------------------------------------------------------ */
/* Mocks */
/* ------------------------------------------------------------------ */

vi.mock("../components/Alert/ErrorAlert", () => ({
  default: ({ apiKey }: { apiKey: string }) => (
    <div data-testid="error-alert">{apiKey}</div>
  ),
}));

vi.mock("../components/dialogContent/ScoreDetailsDialogContent", () => ({
  default: ({
    dialogTitle,
    primaryColor,
    setOpen,
    apiKey,
    studentId,
    theme,
  }: any) => (
    <div
      data-testid="dialog-content"
      data-title={dialogTitle}
      data-color={primaryColor}
      data-api={apiKey}
      data-student={studentId}
      data-theme={theme}
    />
  ),
}));

/* ------------------------------------------------------------------ */

describe("LeadScoreDetailsDialog", () => {
  const DialogInitiatorMock = vi.fn(({ onClick }: any) => (
    <button data-testid="initiator" onClick={onClick}>
      Open Dialog
    </button>
  ));

  const defaultProps = {
    DialogInitiator: DialogInitiatorMock,
    apiKey: "https://www.demoapi.com",
    studentId: "stu-1",
  };

  it("renders ErrorAlert when apiKey is invalid", () => {
    render(<LeadScoreDetailsDialog {...defaultProps} apiKey="invalid-key" />);

    expect(screen.getByTestId("error-alert")).toBeInTheDocument();
  });

  it("renders DialogInitiator button and opens dialog on click", async () => {
    const user = userEvent.setup();
    render(<LeadScoreDetailsDialog {...defaultProps} />);

    const initiator = screen.getByTestId("initiator");
    expect(initiator).toBeInTheDocument();

    await user.click(initiator);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();

    // Dialog content rendered
    expect(screen.getByTestId("dialog-content")).toBeInTheDocument();
  });

  it("closes dialog when backdrop is clicked", async () => {
    const user = userEvent.setup();
    render(<LeadScoreDetailsDialog {...defaultProps} />);

    await user.click(screen.getByTestId("initiator"));

    const backdrop = document.querySelector(".ai-lead-score-dialog-backdrop");
    expect(backdrop).toBeInTheDocument();

    await user.click(backdrop!);

    // Dialog should no longer be in the document
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("does not close dialog when clicking inside the dialog (stopPropagation)", async () => {
    const user = userEvent.setup();
    render(<LeadScoreDetailsDialog {...defaultProps} />);

    await user.click(screen.getByTestId("initiator"));

    const dialog = document.querySelector(".ai-lead-score-dialog")!;
    expect(dialog).toBeInTheDocument();

    await user.click(dialog);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("passes correct default props to ScoreDetailsDialogContent", async () => {
    const user = userEvent.setup();
    render(<LeadScoreDetailsDialog {...defaultProps} />);

    await user.click(screen.getByTestId("initiator"));

    const content = screen.getByTestId("dialog-content");
    expect(content.dataset.color).toBe("#0288d1");
    expect(content.dataset.theme).toBe("light");
    expect(content.dataset.api).toBe(defaultProps.apiKey);
    expect(content.dataset.student).toBe(defaultProps.studentId);
  });

  it("respects custom theme, primaryColor, dialogTitle, and dialogWidth", async () => {
    const user = userEvent.setup();
    render(
      <LeadScoreDetailsDialog
        {...defaultProps}
        dialogTitle="My Dialog"
        theme="dark"
        primaryColor="#ff0000"
        dialogWidth="lg"
      />
    );

    await user.click(screen.getByTestId("initiator"));

    const content = screen.getByTestId("dialog-content");
    expect(content.dataset.color).toBe("#ff0000");
    expect(content.dataset.theme).toBe("dark");
    expect(content.dataset.title).toBe("My Dialog");

    const dialog = document.querySelector(".ai-lead-score-dialog")!;
    expect(dialog.classList).toContain("ai-lead-score-dialog--lg");
    expect(dialog.classList).toContain("ai-lead-score-dark");
  });
});
