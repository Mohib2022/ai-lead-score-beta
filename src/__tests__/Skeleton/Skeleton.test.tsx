import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import Skeleton, {
  LeadScoreHistorySkeleton,
  LeadScoreRecommendationSkeleton,
  LeadScoreOverviewSkeleton,
  LeadScoreFactorSkeleton,
  LeadScoreSignalSkeleton,
  LeadScoreRiskSkeleton,
} from "../../components/Skeleton/Skeleton";

/* ------------------------ TESTS ------------------------ */

describe("Skeleton component", () => {
  it("renders with default props", () => {
    const { container } = render(<Skeleton />);
    const el = container.querySelector(".raw-skeleton")!;
    expect(el).toBeInTheDocument();
    expect(el.classList).toContain("raw-skeleton--text");
    expect(el.classList).toContain("raw-skeleton--pulse");
    expect(el.classList).toContain("raw-skeleton--theme-light");
  });

  it("renders with custom props", () => {
    const { container } = render(
      <Skeleton
        animation="wave"
        variant="circular"
        theme="dark"
        width={50}
        height={50}
        styles={{ backgroundColor: "red" }}
      />
    );
    const el = container.querySelector(".raw-skeleton")!;
    expect(el).toBeInTheDocument();
    expect(el.classList).toContain("raw-skeleton--circular");
    expect(el.classList).toContain("raw-skeleton--wave");
    expect(el.classList).toContain("raw-skeleton--theme-dark");
    expect(el).toHaveStyle({
      width: "50px",
      height: "50px",
      backgroundColor: "red",
    });
  });
});

describe("LeadScoreOverviewSkeleton", () => {
  it("renders multiple Skeletons and applies theme", () => {
    const { container } = render(<LeadScoreOverviewSkeleton theme="dark" />);
    const skeletons = container.querySelectorAll(".raw-skeleton");
    expect(skeletons.length).toBeGreaterThan(0);
    skeletons.forEach((s) => {
      expect(s.classList).toContain("raw-skeleton--theme-dark");
    });
  });
});

describe("LeadScoreFactorSkeleton", () => {
  it("renders multiple factor Skeletons", () => {
    const { container } = render(<LeadScoreFactorSkeleton theme="light" />);
    const skeletons = container.querySelectorAll(".raw-skeleton");
    expect(skeletons.length).toBeGreaterThanOrEqual(12); // 3 factors * 4 skeletons per factor
  });
});

describe("LeadScoreSignalSkeleton", () => {
  it("renders signal Skeletons", () => {
    const { container } = render(<LeadScoreSignalSkeleton theme="light" />);
    const skeletons = container.querySelectorAll(".raw-skeleton");
    expect(skeletons.length).toBeGreaterThanOrEqual(12); // 3 signals * multiple skeletons
  });
});

describe("LeadScoreRiskSkeleton", () => {
  it("renders risk Skeletons", () => {
    const { container } = render(<LeadScoreRiskSkeleton theme="dark" />);
    const skeletons = container.querySelectorAll(".raw-skeleton");
    expect(skeletons.length).toBeGreaterThanOrEqual(20); // multiple skeletons per risk
  });
});

describe("LeadScoreRecommendationSkeleton", () => {
  it("renders recommendation Skeletons", () => {
    const { container } = render(
      <LeadScoreRecommendationSkeleton theme="light" />
    );
    const skeletons = container.querySelectorAll(".raw-skeleton");
    expect(skeletons.length).toBeGreaterThanOrEqual(18); // multiple skeletons per recommendation
  });
});

describe("LeadScoreHistorySkeleton", () => {
  it("renders history Skeletons", () => {
    const { container } = render(<LeadScoreHistorySkeleton theme="dark" />);
    const skeletons = container.querySelectorAll(".raw-skeleton");
    expect(skeletons.length).toBeGreaterThanOrEqual(18); // multiple skeletons per timeline item
  });
});
