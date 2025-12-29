import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import ShowSingleLeadScore from "../components/ShowSingleLeadScore";

/* ------------------------------------------------------------------ */
/* Mocks */
/* ------------------------------------------------------------------ */

vi.mock("../components/Alert/ErrorAlert", () => ({
  default: ({ apiKey }: { apiKey: string }) => (
    <div data-testid="error-alert">{apiKey}</div>
  ),
}));

vi.mock("../components/Skeleton/Skeleton", () => ({
  default: () => <div data-testid="skeleton" />,
}));

/* ------------------------------------------------------------------ */

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.runOnlyPendingTimers();
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe("ShowSingleLeadScore", () => {
  it("renders ErrorAlert when apiKey is invalid", () => {
    render(<ShowSingleLeadScore apiKey="invalid-key" studentId="123" />);

    expect(screen.getByTestId("error-alert")).toBeInTheDocument();
  });

  it("renders Skeleton initially when apiKey is valid", () => {
    render(
      <ShowSingleLeadScore apiKey="https://www.demoapi.com" studentId="123" />
    );

    expect(screen.getByTestId("skeleton")).toBeInTheDocument();
  });

  it("renders ScoreChip after lead score is loaded", async () => {
    render(
      <ShowSingleLeadScore apiKey="https://www.demoapi.com" studentId="123" />
    );

    // Resolve fetchLeadScore timeout
    await act(async () => {
      vi.advanceTimersByTime(1000);
    });

    const chip = document.querySelector(".lead-score-chip");
    expect(chip).toBeInTheDocument();
  });

  it("passes loading and score to CustomComponent when provided", async () => {
    const CustomComponent = ({
      isLoading,
      score,
    }: {
      isLoading: boolean;
      score: number;
    }) => (
      <div data-testid="custom-component">{isLoading ? "loading" : score}</div>
    );

    render(
      <ShowSingleLeadScore
        apiKey="https://www.demoapi.com"
        studentId="123"
        CustomComponent={CustomComponent}
      />
    );

    const loading = screen.queryByText("loading");
    expect(loading).toBeInTheDocument();

    // Resolve async score
    await act(async () => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.queryByText("loading")).not.toBeInTheDocument();
  });

  it("re-fetches score when studentId changes", async () => {
    const { rerender } = render(
      <ShowSingleLeadScore apiKey="https://www.demoapi.com" studentId="1" />
    );

    await act(async () => {
      vi.advanceTimersByTime(1000);
    });

    rerender(
      <ShowSingleLeadScore apiKey="https://www.demoapi.com" studentId="2" />
    );

    expect(screen.getByTestId("skeleton")).toBeInTheDocument();

    await act(async () => {
      vi.advanceTimersByTime(1000);
    });

    expect(document.querySelector(".lead-score-chip")).toBeInTheDocument();
  });
});
