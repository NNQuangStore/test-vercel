import { Period } from "@/app/(private)/(dashboard)/ui/revenue";
import React, { useState } from "react";

interface PeriodSelectorProps {
  callback?: (period: Period) => void;
  className?: string;
}

const PeriodSelector: React.FC<PeriodSelectorProps> = ({
  callback,
  className = "",
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState<Period>("Week");
  const periods: Period[] = ["Day", "Week", "Month", "Year"];

  const onChange = (period: Period) => {
    setSelectedPeriod(period);
    if (callback != undefined) {
      callback(period);
    }
  };

  return (
    <div className={`flex space-x-2 rounded-sm bg-gray-200 p-2 ${className}`}>
      {periods.map((period) => (
        <button
          key={period}
          className={`px-3 py-2 rounded-lg text-sm font-medium ${
            selectedPeriod === period
              ? "bg-primary-5 text-white"
              : "bg-gray-200 text-gray-500"
          }`}
          onClick={() => onChange(period)}
        >
          {period}
        </button>
      ))}
    </div>
  );
};

export default PeriodSelector;

