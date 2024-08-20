import { Row } from "antd";
import React from "react";

interface ItemDashboardProps {
  icon: React.ReactNode;
  title: string;
  value: number | string;
  timeFrame: string;
  percentageChange: string;
  isPositive: boolean;
  isCurrency?: boolean;
}

const ItemDashboard: React.FC<ItemDashboardProps> = ({
  icon,
  title,
  value,
  timeFrame,
  percentageChange,
  isPositive,
  isCurrency = false,
}) => {
  return (
    <div className="flex items-center justify-between h-22 min-h-[100px] w-1/2 max-lg:w-full bg-white border-gray-100 border-[1px] px-4">
      <div className="flex items-center">
        <div className="bg-gray-100 p-2 rounded-lg">{icon}</div>
        <div className="ml-4">
          <div className="flex flex-nowrap">
            {title}
            <div className="text-xs rounded-sm p-1 ml-2 text-primary-5 bg-primary-bg-2">
              {timeFrame}
            </div>
          </div>
          <p className="text-2xl font-bold">
            {/* //TODO: Update */}
            {isCurrency ? "$259,765.24" : value}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p
          className={`text-xs p-2 rounded-sm ${
            isPositive ? "text-secondary-3" : "text-error-1"
          }
          ${isPositive ? "bg-success-5" : "bg-error-5"}
          `}
        >
          {percentageChange}
        </p>
      </div>
    </div>
  );
};

export default ItemDashboard;
