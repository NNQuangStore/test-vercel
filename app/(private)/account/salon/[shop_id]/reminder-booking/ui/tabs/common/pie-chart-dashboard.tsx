import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js/auto";
import ChartDataLabels from "chartjs-plugin-datalabels";

import Select from "@/components/Select";

interface PieChartDashboardProps {
  data: number[];
  labels: string[];
  colors: string[];
}

const PieChartDashboard: React.FC<PieChartDashboardProps> = ({
  data,
  labels,
  colors,
}) => {
  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: colors,
      },
    ],
  };
  const options = {
    plugins: {
      legend: {
        display: false,
      },
      datalabels: {
        //@ts-ignore
        formatter: (value, ctx) => {
          const datapoints = ctx.chart.data.datasets[0].data;
          const total = datapoints.reduce(
            //@ts-ignore
            (total, datapoint) => total + datapoint,
            0
          );
          const percentage = (value / total) * 100;
          return percentage.toFixed(2) + "%";
        },
        color: "#fff",
      },
    },
  };
  return (
    <div className="bg-[#DFECFF] p-4">
      <div className="flex justify-between items-center">
        <div>
          <div className="flex items-center">
            {labels.map((label, index) => (
              <div key={index} className="flex items-center mr-4">
                <div
                  className={`w-2 h-2 mr-1`}
                  style={{ backgroundColor: colors[index] }}
                ></div>
                <span className="text-gray-500">{label}</span>
                <span className="ml-1 text-gray-700 font-semibold">
                  {data[index]}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <Select
            value="Week"
            options={[
              {
                label: "Week",
                value: "Week",
              },
              {
                label: "Month",
                value: "Month",
              },
              {
                label: "Year",
                value: "Year",
              },
            ]}
          />
        </div>
      </div>
      <div className="mt-4 h-44 flex justify-center">
        {/* @ts-ignore */}
        <Pie
          data={chartData}
          options={options}
          //@ts-ignore
          plugins={[ArcElement, Tooltip, Legend, ChartDataLabels]}
        />
      </div>
    </div>
  );
};

export default PieChartDashboard;
