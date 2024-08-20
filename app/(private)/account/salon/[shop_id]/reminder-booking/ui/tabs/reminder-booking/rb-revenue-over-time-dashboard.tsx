import React from 'react';

interface RBRevenueOverTimeDashboardProps {
  label: string;
  value?: string | number;
  borderColor: string;
  percentageChange?: number;
  isPositiveChange: boolean;
}

const RBRevenueOverTimeDashboard: React.FC<RBRevenueOverTimeDashboardProps> = ({
  label,
  value,
  borderColor,
  percentageChange = 0,
  isPositiveChange,
}) => {
  return (
    <div
      key={label}
      id={label}
      className="flex items-start mr-8 py-5"
    >
      <span
        className="mt-2 w-2 h-2 rounded-full mr-2"
        style={{
          background: borderColor,
        }}
      ></span>
      <div>
        <p className="text-gray-600">{label}</p>
        <h2 className="text-xl font-semibold">
          {value}
          <span
            className={`${
              isPositiveChange ? "text-green-700" : "text-red-700"
            } ml-2 text-sm`}
          >
            {isPositiveChange ? "+" : "-"}
            {Math.abs(percentageChange)}%
          </span>
        </h2>
      </div>
    </div>
  );
};

export default RBRevenueOverTimeDashboard;