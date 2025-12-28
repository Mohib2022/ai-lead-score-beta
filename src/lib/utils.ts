export type timelineTypes = "table" | "card" | undefined;
export type themeTypes = "dark" | "light" | undefined;
export type dialogWidth = "sm" | "md" | "lg" | "full";
export type TimeRangeOption = "7" | "15" | "30";

export interface leadScoreHeaderDetails {
  name: string;
  lead_score: number;
  conversion_chance: string;
  conversion_chance_in_percentage: number;
  last_updated: string;
  current_status: string;
  current_status_description: string;
  lead_stage: string;
}

export interface LeadScoreTabProps {
  theme?: themeTypes;
  studentId: string;
  apiKey: string;
  styles?: React.CSSProperties;
}

export const returnMaxUsedClass = (
  elements: NodeListOf<HTMLTableCellElement>
): string => {
  const commonClasses: { [key: number]: string } = {};

  elements.forEach((th) => {
    let thClassesCount = 0;
    elements.forEach((nTh) => {
      if (nTh.className === th.className) thClassesCount += 1;
    });
    commonClasses[thClassesCount] = th.className;
  });
  const maxUsedKey = Math.max(...Object.keys(commonClasses).map(Number));

  return commonClasses[maxUsedKey];
};
