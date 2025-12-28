import React, { type ComponentType } from "react";
import ErrorAlert from "./Alert/ErrorAlert";
import Skeleton from "./Skeleton/Skeleton";
import type { themeTypes } from "../lib/utils";

interface ScoreChipProps {
  score: number;
  width?: number | string;
  height?: number | string;
  styles?: React.CSSProperties;
  primaryColor?: string;
}

interface ShowSingleLeadScoreProps {
  apiKey: string;
  studentId: string;
  CustomComponent?: ComponentType<{
    isLoading: boolean;
    score: number;
  }>;
  theme?: themeTypes;
  width?: number | string;
  height?: number | string;
  styles?: React.CSSProperties;
  primaryColor?: string;
}

function ShowSingleLeadScore({
  apiKey,
  studentId,
  CustomComponent,
  theme,
  width = 25,
  height = 25,
  styles,
  primaryColor,
}: ShowSingleLeadScoreProps) {
  const [leadScore, setLeadScore] = React.useState<number>(0);
  const [loading, setLoading] = React.useState<boolean>(true);

  React.useEffect(() => {
    // Dummy promise that returns a random lead score after 1 second
    const fetchLeadScore = async () => {
      return new Promise<number>((resolve) => {
        setTimeout(() => {
          const randomScore = Math.floor(Math.random() * 101); // Random score between 0 and 100
          resolve(randomScore);
        }, 1000);
      });
    };
    setLoading(true);
    fetchLeadScore().then((score) => {
      setLoading(false);
      setLeadScore(score);
    });
  }, [apiKey, studentId]);

  if (apiKey !== "https://www.demoapi.com") {
    return <ErrorAlert apiKey={apiKey} />;
  }

  return (
    <>
      {CustomComponent ? (
        <CustomComponent isLoading={loading} score={leadScore} />
      ) : (
        <>
          {loading ? (
            <Skeleton
              theme={theme}
              variant="circular"
              width={width}
              height={height}
              styles={styles}
            />
          ) : (
            <ScoreChip
              styles={styles}
              width={width}
              height={height}
              score={leadScore}
              primaryColor={primaryColor}
            />
          )}
        </>
      )}
    </>
  );
}

function ScoreChip({
  score,
  styles,
  width = 25,
  height = 25,
  primaryColor = "#0288d1",
}: ScoreChipProps) {
  return (
    <span
      style={{
        ...styles,
        width: width,
        height: height,
        backgroundColor: primaryColor,
      }}
      className={` lead-score-chip`}
    >
      {" "}
      {score}{" "}
    </span>
  );
}

export default ShowSingleLeadScore;
