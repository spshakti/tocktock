import React from "react";

export interface WeekProgressBarProps {
  totalHours: number;
  targetHours: number;
}

const WeekProgressBar: React.FC<WeekProgressBarProps> = ({
  totalHours,
  targetHours,
}) => {
  const progressPercent = Math.min(
    100,
    Math.round((totalHours / targetHours) * 100)
  );

  return (
    <div className="flex flex-col items-end gap-1.5 pt-0.5">
      <span className="text-sm font-semibold text-gray-900">
        {totalHours}/{targetHours} hrs
      </span>
      <div className="flex items-center gap-2">
        <div className="w-32 h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-amber-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className="text-xs text-gray-500">{progressPercent}%</span>
      </div>
    </div>
  );
};

export default WeekProgressBar;
