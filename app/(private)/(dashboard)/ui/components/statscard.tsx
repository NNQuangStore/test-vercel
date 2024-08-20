import { colorsSet } from "@/tailwind.config";
import React from "react";
import Chart, { CategoryScale } from "chart.js/auto";
import { Line } from "react-chartjs-2";

export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface StatsCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  percentageChange: number;
  chartData: ChartDataPoint[];
}

const StatsCard: React.FC<StatsCardProps> = ({
  icon,
  title,
  value,
  percentageChange,
  chartData,
}) => {
  const isPositiveChange = percentageChange >= 0;

  const data = {
    labels: chartData.map((d) => d.name),
    datasets: [
      {
        label: title,
        data: chartData.map((d) => d.value),
        fill: false,
        backgroundColor: isPositiveChange ? colorsSet["tag-positive-bg"] : colorsSet["tag-negative-bg"],
        borderColor: isPositiveChange ? colorsSet["tag-positive-bg"] : colorsSet["tag-negative-bg"],
        tension: 0.4,
        borderWidth: 1.5,
        pointRadius: 0, // Hide data points
      },
    ],
  };

  const options = {
    scales: {
      x: {
        display: false, // Hide x-axis
      },
      y: {
        display: false, // Hide y-axis
        beginAtZero: true, // Start y-axis at 0
      },
    },
    plugins: {
      legend: {
        display: false, // Hide legend
      },
      tooltip: {
        enabled: false, // Hide tooltip
      },
    },
  };

  return (
    <div className="p-4 rounded-lg flex-1 items-center justify-between relative">
      {/* Icon, Title, and Value */}
      <div className="flex items-start">
        <div className="flex items-center justify-center mr-4 rounded-sm px-2 bg-white w-12 h-12">
          {icon}
        </div>
        <div className="flex-1">
          <p className="text-gray-400 text-sm mb-1">{title}</p>
          <p className="text-lg font-semibold">{value}</p>
          {/* Percentage Change and Chart */}
          <div className="mt-1 justify-start w-2/3 max-h-[50px]">
            <Line data={data} options={options} plugins={[CategoryScale]}/>
          </div>
        </div>
      </div>
      <div
        className={`absolute top-3 right-2 rounded-sm px-1 py-1 text-xs ${
          percentageChange >= 0
            ? "bg-green-200 text-green-700"
            : "bg-red-200 text-red-700"
        }`}
      >
        {isPositiveChange ? "+" : "-"}
        {Math.abs(percentageChange)}%
      </div>
    </div>
  );
};

export default StatsCard;
