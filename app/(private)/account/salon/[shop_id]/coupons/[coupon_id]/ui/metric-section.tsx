import React from "react";
import { CaretUpOutlined, CaretDownOutlined } from "@ant-design/icons";

interface MetricSectionProps {
  title: string;
  value: string;
  percentage: number;
}

const MetricSection: React.FC<MetricSectionProps> = ({
  title,
  value,
  percentage,
}) => {
  const isPositive = percentage >= 0;

  return (
    <div className="flex flex-col items-start">
      <span className="text-sm pb-1.5">
        {title} {" "}
        <span className="bg-primary-bg-2 text-primary-5 p-1 rounded-sm text-xs">24h</span>
      </span>
      <div className="flex items-center space-x-2 self-end">
        <span className="text-3xl">{value}</span>
      </div>
    </div>
  );
};

export default MetricSection;
