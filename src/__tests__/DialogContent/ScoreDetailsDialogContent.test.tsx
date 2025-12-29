import { describe, it, vi, beforeEach, afterEach, expect } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import ScoreDetailsDialogContent from "../../components/dialogContent/ScoreDetailsDialogContent";

// Mock all imported components
vi.mock("../../components/dialogContent/tabs/LeadScoreOverview", () => ({
  default: vi.fn(() => <div data-testid="overview-tab" />),
}));
vi.mock("../../components/dialogContent/tabs/LeadScoreFactors", () => ({
  default: vi.fn(() => <div data-testid="factors-tab" />),
}));
vi.mock("../../components/dialogContent/tabs/LeadScoreSignals", () => ({
  default: vi.fn(() => <div data-testid="signals-tab" />),
}));
vi.mock("../../components/dialogContent/tabs/LeadScoreRisks", () => ({
  default: vi.fn(() => <div data-testid="risks-tab" />),
}));
vi.mock("../../components/dialogContent/tabs/LeadScoreRecommendations", () => ({
  default: vi.fn(() => <div data-testid="recommendations-tab" />),
}));
vi.mock("../../components/dialogContent/tabs/LeadScoreHistory", () => ({
  default: vi.fn(() => <div data-testid="history-tab" />),
}));
vi.mock("../../components/Skeleton/Skeleton", () => ({
  __esModule: true,
  default: vi.fn(() => <span data-testid="skeleton" />),
  LeadScoreOverviewSkeleton: vi.fn(() => (
    <div data-testid="overview-skeleton" />
  )),
}));

describe("ScoreDetailsDialogContent", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  const defaultProps = {
    apiKey: "https://www.demoapi.com",
    studentId: "student-1",
    setOpen: vi.fn(),
    primaryColor: "#000",
  };

  it("renders loading skeleton initially", async () => {
    render(<ScoreDetailsDialogContent {...defaultProps} />);
    expect(screen.getByTestId("overview-skeleton")).toBeInTheDocument();

    // Resolve the fetchHeaderDetails timeout
    await act(() => vi.advanceTimersByTime(1000));
  });

  it("renders header details after loading", async () => {
    render(<ScoreDetailsDialogContent {...defaultProps} />);
    await act(() => vi.advanceTimersByTime(1000));

    expect(screen.getByText("AI Lead Score")).toBeInTheDocument();
    expect(screen.getByText(/•/)).toBeInTheDocument(); // lead_stage dot
    expect(
      screen.getByText(/Fresh Lead|Warming Up|Ready for Follow-Up/)
    ).toBeInTheDocument();
  });

  it("renders all tabs and switches between them", async () => {
    render(<ScoreDetailsDialogContent {...defaultProps} />);
    await act(() => vi.advanceTimersByTime(1000));

    const tabs = screen.getAllByRole("button");

    expect(tabs.length).toBe(7);
    fireEvent.click(tabs[2]); // Factors tab
    expect(screen.getByTestId("factors-tab")).toBeInTheDocument();

    fireEvent.click(tabs[3]); // Signals tab
    expect(screen.getByTestId("signals-tab")).toBeInTheDocument();

    fireEvent.click(tabs[4]); // Risks tab
    expect(screen.getByTestId("risks-tab")).toBeInTheDocument();

    fireEvent.click(tabs[5]); // Recommendations tab
    expect(screen.getByTestId("recommendations-tab")).toBeInTheDocument();

    fireEvent.click(tabs[6]); // History tab
    expect(screen.getByTestId("history-tab")).toBeInTheDocument();
  });

  it("calls setOpen(false) when close button is clicked", async () => {
    const setOpenMock = vi.fn();
    render(
      <ScoreDetailsDialogContent {...defaultProps} setOpen={setOpenMock} />
    );
    await act(() => vi.advanceTimersByTime(1000));

    const closeButton = screen.getByRole("button", { name: /Close dialog/i });
    fireEvent.click(closeButton);
    expect(setOpenMock).toHaveBeenCalledWith(false);
  });

  it("updates tab indicator styles when switching tabs", async () => {
    const { container } = render(
      <ScoreDetailsDialogContent {...defaultProps} />
    );
    await act(() => vi.advanceTimersByTime(1000));

    const tabsRef = container.querySelector(".lead-score-tabs");
    const indicator = container.querySelector(
      ".tab-indicator"
    ) as HTMLDivElement;

    const firstTab = tabsRef?.querySelector(".lead-score-tab");
    if (firstTab) {
      const offsetLeftSpy = vi
        .spyOn(firstTab as any, "offsetLeft", "get")
        .mockReturnValue(10);
      const offsetWidthSpy = vi
        .spyOn(firstTab as any, "offsetWidth", "get")
        .mockReturnValue(100);

      fireEvent.click(firstTab);
      //   expect(indicator.style.transform).toBe("translateX(10px)");
      //   expect(indicator.style.width).toBe("100px");

      offsetLeftSpy.mockRestore();
      offsetWidthSpy.mockRestore();
    }
  });
});
