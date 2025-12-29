import type { themeTypes } from "../../lib/utils";

export type SkeletonVariant = "text" | "rectangular" | "rounded" | "circular";

export type SkeletonAnimation = "pulse" | "wave";

export type SkeletonTheme = "light" | "dark";

export interface SkeletonProps {
  animation?: SkeletonAnimation;

  variant?: SkeletonVariant;
  theme?: SkeletonTheme;

  width?: number | string;
  height?: number | string;
  styles?: React.CSSProperties;
}

interface themeProps {
  theme?: themeTypes;
}

function Skeleton({
  animation = "pulse",
  variant = "text",
  theme = "light",
  width,
  height,
  styles,
}: SkeletonProps) {
  return (
    <span
      className={[
        "raw-skeleton",
        `raw-skeleton--${variant}`,
        `raw-skeleton--${animation}`,
        `raw-skeleton--theme-${theme}`,
      ].join(" ")}
      style={{ ...styles, width, height }}
      aria-hidden
    />
  );
}

export default Skeleton;

function LeadScoreOverviewSkeleton({ theme }: themeProps) {
  return (
    <div style={{ gap: 25 }} className="lead-score-tab-details-container">
      {/* Score visualization */}
      <div className="overview-score-card">
        <div className="score-ring">
          <svg viewBox="0 0 120 120">
            <circle className="ring-bg" cx="60" cy="60" r="52" />
            <circle
              className="ring-progress"
              cx="60"
              cy="60"
              r="52"
              style={{
                strokeDasharray: 327,
                strokeDashoffset: 327 - (327 * 0) / 100,
              }}
            />
          </svg>
          <div className="ring-center">
            <span className="ring-score">
              <Skeleton theme={theme} height={25} width={50} />
            </span>
            <span className={`ring-label `}>
              <Skeleton theme={theme} height={20} width={50} />
            </span>
          </div>
        </div>

        <div className="score-summary">
          <Skeleton theme={theme} height={25} width={150} />
          <p className="conversion-value">
            <Skeleton theme={theme} height={30} width={250} />
          </p>
          <p className="summary-hint">
            <Skeleton theme={theme} height={20} width={300} />
          </p>
        </div>
      </div>

      {/* Insights grid */}
      <div className="overview-insights-grid">
        <div className="insight-card ai-lead-score-card">
          <p className="insight-label">
            <Skeleton theme={theme} height={20} width="60%" />
          </p>
          <p className={`insight-value`}>
            <Skeleton theme={theme} height={30} width="70%" />
          </p>
          <p className="insight-desc">
            <Skeleton theme={theme} height={20} width="100%" />
          </p>
        </div>

        <div className="insight-card ai-lead-score-card">
          <p className="insight-label">
            {" "}
            <Skeleton theme={theme} height={20} width="60%" />
          </p>
          <p className="insight-value neutral">
            <Skeleton theme={theme} height={30} width="70%" />
          </p>
          <p className="insight-desc">
            <Skeleton theme={theme} height={20} width="100%" />
          </p>
        </div>

        <div className="insight-card emphasis ai-lead-score-card">
          <p className="insight-label">
            {" "}
            <Skeleton theme={theme} height={20} width="60%" />
          </p>
          <p className="insight-value strong">
            <Skeleton theme={theme} height={25} width="70%" />
          </p>
          <p className="insight-desc">
            <Skeleton theme={theme} height={18} width="100%" />
          </p>
        </div>
      </div>

      {/* Footer note */}
      <div className="ai-recommended-footer">
        <Skeleton theme={theme} height={15} width={"70%"} />
      </div>
    </div>
  );
}

function LeadScoreFactorSkeleton({ theme }: themeProps) {
  return (
    <div>
      {/* Factors list */}
      <div className="factors-list">
        {[0, 1, 2].map((factor) => {
          return (
            <div key={factor} className="factor-card ai-lead-score-card">
              <div className="factor-top">
                <div style={{ width: "80%" }}>
                  <p className="factor-title">
                    <Skeleton theme={theme} height={20} width={"30%"} />
                  </p>
                  <p className="factor-desc">
                    <Skeleton theme={theme} height={18} width={"100%"} />
                  </p>
                </div>

                <div className="factor-impact-visual">
                  <Skeleton theme={theme} height={25} width={20} />
                  <Skeleton theme={theme} height={20} width={15} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="ai-recommended-footer">
        <Skeleton theme={theme} height={15} width={"70%"} />
      </div>
    </div>
  );
}

function LeadScoreSignalSkeleton({ theme }: themeProps) {
  return (
    <>
      <div className="signals-list">
        {[0, 1, 2].map((signal) => (
          <div key={signal} className={`signal-card ai-lead-score-card`}>
            <Skeleton theme={theme} width={10} variant="rounded" />

            <div className="signal-content">
              <div className="signal-title-row">
                <h4>
                  <Skeleton theme={theme} height={20} width={200} />
                </h4>
                <span className="signal-time">
                  <Skeleton theme={theme} height={18} width={100} />
                </span>
              </div>

              <p className="signal-description">
                <Skeleton theme={theme} height={18} width={"80%"} />
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="ai-recommended-footer">
        <Skeleton theme={theme} height={15} width={"70%"} />
      </p>
    </>
  );
}
function LeadScoreRiskSkeleton({ theme }: themeProps) {
  return (
    <>
      <div className="risks-grid">
        {[0, 1, 2].map((risk) => (
          <div key={risk} className={`risk-card ai-lead-score-card`}>
            <Skeleton theme={theme} height={25} width={100} variant="rounded" />

            <h4 className="risk-title">
              <Skeleton theme={theme} height={20} width={"80%"} />
            </h4>
            <p className="risk-description">
              <Skeleton theme={theme} height={18} width={"100%"} />
            </p>
            <p className="risk-description">
              <Skeleton theme={theme} height={18} width={"100%"} />
            </p>

            <div className="risk-meta">
              <div>
                <span className="risk-label">
                  <Skeleton theme={theme} height={20} width={50} />
                </span>
                <span className="risk-value">
                  <Skeleton theme={theme} height={18} width={"70%"} />
                </span>
              </div>

              <div>
                <span className="risk-label">
                  <Skeleton theme={theme} height={20} width={100} />
                </span>
                <span className="risk-value">
                  <Skeleton theme={theme} height={18} width={"100%"} />
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="ai-recommended-footer">
        <p>
          <Skeleton theme={theme} height={15} width={"70%"} />
        </p>
      </div>
    </>
  );
}

function LeadScoreRecommendationSkeleton({ theme }: themeProps) {
  return (
    <>
      <div className="recommendations-list">
        {[0, 1, 2].map((rec) => (
          <div key={rec} className={`recommendation-row ai-lead-score-card`}>
            <div className="rec-main">
              <div className="rec-title-row">
                <h4 style={{ width: "100%" }}>
                  <Skeleton theme={theme} height={20} width={"70%"} />
                </h4>
                <span className={`rec-priority`}>
                  <Skeleton
                    theme={theme}
                    height={20}
                    width={50}
                    variant="rounded"
                  />
                </span>
              </div>

              <p className="rec-description">
                <Skeleton theme={theme} height={18} width={"100%"} />
              </p>
            </div>

            <div className="rec-meta">
              <div>
                <span className="rec-label">
                  <Skeleton theme={theme} height={20} width={150} />
                </span>
                <p>
                  <Skeleton theme={theme} height={18} width={"100%"} />
                </p>
              </div>

              <div>
                <span className="rec-label">
                  <Skeleton theme={theme} height={20} width={150} />
                </span>
                <p>
                  <Skeleton theme={theme} height={18} width={"100%"} />
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="ai-recommended-footer">
        <p>
          <Skeleton theme={theme} height={15} width={"70%"} />
        </p>
      </div>
    </>
  );
}

function LeadScoreHistorySkeleton({ theme }: themeProps) {
  return (
    <>
      <div className="history-timeline">
        {[0, 1, 2].map((item) => (
          <div key={item} className="history-item">
            {/* Timeline rail */}
            <div className="history-rail">
              <Skeleton
                theme={theme}
                height={10}
                width={10}
                variant="circular"
              />
              <Skeleton
                theme={theme}
                width={2}
                height={"100%"}
                styles={{ marginTop: 6 }}
              />
            </div>

            {/* Content */}
            <div className="history-content ai-lead-score-card">
              <div className="history-top">
                <span className="history-score">
                  <Skeleton theme={theme} height={25} width={25} />
                </span>

                <span style={{ padding: 0 }} className={`history-delta `}>
                  <Skeleton
                    theme={theme}
                    height={25}
                    width={25}
                    variant="circular"
                  />
                </span>

                <span className="history-time">
                  <Skeleton theme={theme} height={18} width={100} />
                </span>
              </div>

              <h4 className="history-label">
                {" "}
                <Skeleton theme={theme} height={20} width={200} />
              </h4>
              <p className="history-reason">
                <Skeleton theme={theme} height={18} width={"70%"} />
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="ai-recommended-footer">
        <p>
          <Skeleton theme={theme} height={15} width={"70%"} />
        </p>
      </div>
    </>
  );
}
export {
  LeadScoreHistorySkeleton,
  LeadScoreRecommendationSkeleton,
  LeadScoreOverviewSkeleton,
  LeadScoreFactorSkeleton,
  LeadScoreSignalSkeleton,
  LeadScoreRiskSkeleton,
};
