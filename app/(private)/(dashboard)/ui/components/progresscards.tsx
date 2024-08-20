import { colorsSet } from "@/tailwind.config";
import { Progress } from "antd";
import React from "react";

interface ProgressCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  percent: number;
}

const ProgressCard: React.FC<ProgressCardProps> = ({
  icon,
  title,
  value,
  percent,
}) => {
  return (
    <div className="rounded-full py-3 flex items-center">
      <div className="rounded-full mr-4 flex items-center justify-center">
        {icon}
      </div>
      <div className="flex flex-1 flex-col">
        <div className="flex flex-row">
          <div className="text-gray-600">{title}</div>
          <div className="flex items-center flex-1 justify-end">
            <span className="text-sm font-semibold mr-2">{value}</span>
            <span className="text-sm text-blue-500">{percent}%</span>
          </div>
        </div>
        <Progress
          percent={percent}
          showInfo={false}
          strokeColor={colorsSet["dashboard-progress-stroke"]}
          trailColor={colorsSet["dashboard-progress-trial"]}
        />
      </div>
    </div>
  );
};

export default ProgressCard;
