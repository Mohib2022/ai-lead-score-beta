import { useEffect, useRef, useState } from "react";
import type { TimeRangeOption } from "../../../lib/utils";

interface TimeRangeDropdownProps {
  value: TimeRangeOption;
  onChange: (value: TimeRangeOption) => void;
}

const OPTIONS: { label: string; value: TimeRangeOption }[] = [
  { label: "Last 7 days", value: "7" },
  { label: "Last 15 days", value: "15" },
  { label: "Last 30 days", value: "30" },
];

export default function TimeRangeDropdown({
  value,
  onChange,
}: TimeRangeDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selected = OPTIONS.find((o) => o.value === value);

  return (
    <div className="time-dropdown" ref={ref}>
      <button
        className={`time-dropdown-trigger ${open ? "open" : ""}`}
        onClick={() => setOpen((p) => !p)}
        aria-expanded={open}
      >
        <span>{selected?.label}</span>
        <svg
          className="chevron"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className={`time-dropdown-menu ${open ? "show" : ""}`}>
        <span className="dropdown-caret" />
        {OPTIONS.map((opt) => (
          <button
            key={opt.value}
            className={`time-dropdown-item ${
              opt.value === value ? "active" : ""
            }`}
            onClick={() => {
              onChange(opt.value);
              setOpen(false);
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
