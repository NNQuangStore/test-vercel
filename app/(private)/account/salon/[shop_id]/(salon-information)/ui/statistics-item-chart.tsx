import { ChartDataPoint } from "@/app/(private)/(dashboard)/ui/components/statscard";
import { colorsSet } from "@/tailwind.config";
import Chart, {
  CategoryScale,
  LinearScale,
  LineElement,
  PointElement,
} from "chart.js/auto";
import React from "react";
import { Line } from "react-chartjs-2";
export interface StatisticsItemChartProps {
  title: string;
  value: number;
  chartData: ChartDataPoint[];
}
const StatisticsItemChart: React.FC<StatisticsItemChartProps> = ({
  title,
  value,
  chartData,
}) => {
  const data = {
    labels: chartData.map((d) => d.name),
    datasets: [
      {
        label: title,
        data: chartData.map((d) => d.value),
        fill: true,
        // @ts-ignore
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 80);
          gradient.addColorStop(0, "#00718533"); // Màu bắt đầu (trên cùng)
          gradient.addColorStop(1, "#00718500"); // Màu kết thúc (dưới cùng)
          return gradient;
        },
        borderColor: "#007185",
        tension: 0,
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
    <div className="w-full xl:w-1/2 flex p-2">
      <div className="flex flex-1 justify-between bg-white rounded-sm p-2">
        <div className="flex flex-col justify-between">
          <p className="text-text-4 font-semibold">{title}</p>
          <p>{value}</p>
        </div>
        <div className="flex h-18 w-28 items-end">
          <Line data={data} options={options} plugins={[CategoryScale]} />
        </div>
      </div>
    </div>
  );
};

export default StatisticsItemChart;
