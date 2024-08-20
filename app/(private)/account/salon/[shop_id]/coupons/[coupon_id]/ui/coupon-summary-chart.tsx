import React from "react";
import TimeRangeSelector from "./time-range-selector";
import {
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ChartData,
  ChartOptions,
} from "chart.js";
import Chart, { registerables } from "chart.js/auto";
import { Line } from "react-chartjs-2";
Chart.register(...registerables);

interface CouponSummaryChart {
  data: LineChartData;
}
interface LineChartData extends ChartData<"line"> {}
interface LineChartOptions extends ChartOptions<"line"> {}

const options: LineChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
  scales: {
    x: {
      grid: {
        color: "transparent",
      },
    },
    y: {
      beginAtZero: true,
      ticks: {
        callback: (value: number | string) => `${value}`,
      },
    },
  },
  elements: {
    point: {
      radius: 0,
      hoverRadius: 0,
    },
    line: {
      fill: false,
      tension: 0.5,
      borderWidth: 2,
      borderDash: [10, 10],
    },
  },
};

const CouponSummaryChart: React.FC<CouponSummaryChart> = ({ data }) => {
  return (
    <div className="flex flex-col bg-white rounded-md">
      <div className="flex items-center justify-between p-4 flex-wrap">
        {/* Left Section */}
        <div className="flex items-start space-x-8">
          <div>
            <p className="text-sm text-text-4">Statistics</p>
            <h2 className="text-lg font-semibold text-neutral-7">
              Coupon Report
            </h2>
          </div>
        </div>
        {/* Center Section */}
        <div className="flex flex-col items-start">
          <div className="flex items-center py-2">
            <span className="h-2 w-2 bg-teal-700 rounded-full"></span>
            <span className="text-gray-700 text-sm ml-2">
              Customer Print Coupon
            </span>
          </div>
          <div className="flex items-center py-2">
            <span className="h-2 w-2 bg-orange-500 rounded-full"></span>
            <span className="text-gray-700 text-sm  ml-2">
              Customer Use Coupon
            </span>
          </div>
        </div>
        {/* Right Section */}
        <TimeRangeSelector onSelect={() => undefined} />
      </div>
      <div className="h-80 w-full p-4">
        <Line
          data={data}
          options={options}
          plugins={[CategoryScale, LinearScale, PointElement, LineElement]}
        />
      </div>
    </div>
  );
};

export default CouponSummaryChart;

export const mockupDataCouponSummaryChart: LineChartData = {
  labels: [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ],
  datasets: [
    {
      label: "Customer Print Coupon",
      data: [0, 200, 400, 600, 800, 1000, 700, 500, 300, 200, 100, 0],
      borderColor: "#0f766e",
    },
    {
      label: "Customer Use Coupon",
      data: [0, 400, 600, 800, 1000, 900, 700, 400, 500, 700, 500, 0],
      borderColor: "#ea580c",
    },
  ],
};
