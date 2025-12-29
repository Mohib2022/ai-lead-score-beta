import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LeadScoreDetailsSidebar from "../components/LeadScoreDetailsSidebar";

/* ------------------------ MOCKS ------------------------ */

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
      data-testid="sidebar-content"
      data-title={dialogTitle}
      data-color={primaryColor}
      data-api={apiKey}
      data-student={studentId}
      data-theme={theme}
    />
  ),
}));

/* ---------------------- TESTS ---------------------- */

describe("LeadScoreDetailsSidebar", () => {
  const DialogInitiatorMock = ({ onClick }: any) => (
    <button data-testid="initiator" onClick={onClick}>
      Open Sidebar
    </button>
  );

  const defaultProps = {
    DialogInitiator: DialogInitiatorMock,
    apiKey: "https://www.demoapi.com",
    studentId: "stu-1",
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders ErrorAlert when apiKey is invalid", () => {
    render(<LeadScoreDetailsSidebar {...defaultProps} apiKey="invalid-key" />);

    expect(screen.getByTestId("error-alert")).toBeInTheDocument();
  });

  it("renders DialogInitiator and opens sidebar on click", async () => {
    const user = userEvent.setup();
    render(<LeadScoreDetailsSidebar {...defaultProps} />);

    const initiator = screen.getByTestId("initiator");
    expect(initiator).toBeInTheDocument();

    await user.click(initiator);

    const sidebar = document.querySelector(".ai-lead-score-sidebar");
    expect(sidebar).toBeInTheDocument();
    expect(screen.getByTestId("sidebar-content")).toBeInTheDocument();
  });

  it("closes sidebar when backdrop is clicked", async () => {
    const user = userEvent.setup();
    render(<LeadScoreDetailsSidebar {...defaultProps} />);

    await user.click(screen.getByTestId("initiator"));

    const backdrop = document.querySelector(".ai-lead-score-dialog-backdrop");
    expect(backdrop).toBeInTheDocument();

    await user.click(backdrop!);

    expect(document.querySelector(".ai-lead-score-sidebar")).toBeNull();
  });

  it("does not close sidebar when clicking inside sidebar (stopPropagation)", async () => {
    const user = userEvent.setup();
    render(<LeadScoreDetailsSidebar {...defaultProps} />);

    await user.click(screen.getByTestId("initiator"));

    const sidebar = document.querySelector(".ai-lead-score-sidebar")!;
    expect(sidebar).toBeInTheDocument();

    await user.click(sidebar);

    expect(
      document.querySelector(".ai-lead-score-sidebar")
    ).toBeInTheDocument();
  });

  it("applies default props to sidebar content", async () => {
    const user = userEvent.setup();
    render(<LeadScoreDetailsSidebar {...defaultProps} />);

    await user.click(screen.getByTestId("initiator"));

    const content = screen.getByTestId("sidebar-content");
    expect(content.dataset.color).toBe("#0288d1");
    expect(content.dataset.theme).toBe("light");
    expect(content.dataset.api).toBe(defaultProps.apiKey);
    expect(content.dataset.student).toBe(defaultProps.studentId);

    const sidebar = document.querySelector(".ai-lead-score-sidebar")!;
    expect(sidebar.classList).toContain("ai-lead-score-sidebar--lg");
    expect(sidebar.classList).toContain("ai-lead-score-sidebar--right");
    expect(sidebar.classList).toContain("ai-lead-score-light");
  });

  it("respects custom props: theme, primaryColor, sidebarWidth, sidebarPosition, and title", async () => {
    const user = userEvent.setup();
    render(
      <LeadScoreDetailsSidebar
        {...defaultProps}
        sidebarTitle="Custom Sidebar"
        theme="dark"
        primaryColor="#ff0000"
        sidebarWidth="sm"
        sidebarPosition="left"
      />
    );

    await user.click(screen.getByTestId("initiator"));

    const content = screen.getByTestId("sidebar-content");
    expect(content.dataset.title).toBe("Custom Sidebar");
    expect(content.dataset.color).toBe("#ff0000");
    expect(content.dataset.theme).toBe("dark");

    const sidebar = document.querySelector(".ai-lead-score-sidebar")!;
    expect(sidebar.classList).toContain("ai-lead-score-sidebar--sm");
    expect(sidebar.classList).toContain("ai-lead-score-sidebar--left");

    const backdrop = document.querySelector(
      ".ai-lead-score-dialog-backdrop"
    )! as HTMLElement;
    expect(backdrop.style.justifyContent).toBe("flex-start");
  });
});
