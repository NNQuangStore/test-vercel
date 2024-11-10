import { ArcElement, Legend, Tooltip } from "chart.js/auto";
import ChartDataLabels from "chartjs-plugin-datalabels";
import React from "react";
import { Pie } from "react-chartjs-2";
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
    <div className="w-full h-full bg-neutral-3 p-4">
      <div className="flex justify-between items-center">
        <div className="flex flex-1 flex-col items-center">
          {labels.map((label, index) => (
            <div key={index} className="w-[200px] flex items-center justify-between mr-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-2 h-2 mr-1`}
                  style={{ backgroundColor: colors[index] }}
                ></div>
                <p className="text-[18px] font-poppins font-normal text-text-5">
                  {label}
                </p>
              </div>
              <span className="ml-1 text-gray-700 font-semibold">
                {data[index]}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex justify-center">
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
