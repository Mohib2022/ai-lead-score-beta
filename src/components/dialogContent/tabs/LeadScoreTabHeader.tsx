import { type Dispatch, type SetStateAction } from "react";
import type { TimeRangeOption } from "../../../lib/utils";
import TimeRangeDropdown from "./TimeRangeDropdown";

interface LeadScoreTabHeaderProps {
  value: TimeRangeOption;
  setValue: Dispatch<SetStateAction<TimeRangeOption>>;
  heading: string;
  description: string;
}

function LeadScoreTabHeader({
  setValue,
  value,
  heading,
  description,
}: LeadScoreTabHeaderProps) {
  return (
    <div className="score-tab-details-header">
      <div>
        <h3>{heading}</h3>
        <p>{description}</p>
      </div>
      <TimeRangeDropdown value={value} onChange={(value) => setValue(value)} />
    </div>
  );
}

export default LeadScoreTabHeader;
