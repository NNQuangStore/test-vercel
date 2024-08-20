import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";
import { colorsSet } from "@/tailwind.config";

interface Dataset {
  label: string;
  data: number[];
  backgroundColor: string;
  borderColor: string;
  fill?: boolean;
  value?: string | number;
  percentageChange?: number;
}

interface ChartData {
  labels: string[];
  datasets: Dataset[];
}

export type Period = "Day" | "Week" | "Month" | "Year";

interface RevenueOverTimeChartProps {
  title: string;
  data: ChartData;
  selectedPeriod: Period;
}

const RevenueOverTimeChart: React.FC<RevenueOverTimeChartProps> = ({
  title,
  data,
  selectedPeriod,
}) => {
  const handlePeriodChange = (period: Period) => {
    // Handle logic for selecting a period (e.g., fetch new data)
    console.log("Selected period:", period);
  };

  const options = {
    interaction: {
      mode: "index",
    },
    scales: {
      x: {
        type: "category", // Ensure correct scale type
        ticks: {
          color: colorsSet["chart-tick"],
        },
        grid: {
          color: "transparent",
        },
      },
      y: {
        type: "linear", // Ensure correct scale type
        beginAtZero: true,
        position: "right",
        max: Math.round(
          Math.max(...data.datasets.flatMap((dataset) => dataset.data)) * 1.5
        ),
        grid: {
          color: "transparent",
        },
        ticks: {
          color: colorsSet["chart-tick"],
          callback: (value: string) =>
            Number(value) >= 1000
              ? "$" + Number(value) / 1000 + "k"
              : "$" + value,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        boxWidth: 8,
        backgroundColor: colorsSet["chart-tooltip-bg"],
        titleColor: "white",
        usePointStyle: true,
        enabled: true,
        callbacks: {
          labelPointStyle: () => {
            return {
              pointStyle: "circle",
              rotation: 0,
            };
          },
          label: (context: {
            dataset: { label: string };
            parsed: { y: any };
          }) => {
            // Customize tooltip text
            const label = context.dataset.label || "";
            const value = context.parsed.y;
            return `${label}: $${value}`;
          },
        },
      },
    },
    elements: {
      point: {
        radius: 0,
        hoverRadius: 3,
        hitRadius: 10,
        borderWidth: 0,
        hoverBorderWidth: 5,
      },
      line: {
        borderWidth: 3,
        fill: false,
        tension: 0,
      },
    },
  };

  const plugins = [
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    {
      // Draw line dash
      id: "annotationline",
      beforeDraw: (chart: {
        tooltip: { _active: string | any[] };
        scales: { y: any };
        ctx: any;
      }) => {
        if (chart.tooltip?._active?.length) {
          const x = chart.tooltip._active[0].element.x;
          const yAxis = chart.scales.y;
          const ctx = chart.ctx;
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(x, yAxis.top);
          ctx.lineTo(x, yAxis.bottom);
          ctx.lineWidth = 1;
          ctx.strokeStyle = colorsSet["chart-dashline-stroke"];
          ctx.setLineDash([6, 6]);
          ctx.stroke();
          ctx.restore();
        }
      },
    },
    {
      // Draw alternate background stripes
      id: "fillAlternatePlugin",
      beforeDraw: (chart: {
        ctx: any;
        chartArea: any;
        getDatasetMeta: (arg0: number) => any;
      }) => {
        const ctx = chart.ctx;
        const chartArea = chart.chartArea;
        const meta = chart.getDatasetMeta(0);
        if (meta.data.length > 1) {
          for (let i = 1; i < meta.data.length; i++) {
            const startPoint = meta.data[i - 1];
            const endPoint = meta.data[i];

            // Lấy tọa độ x, y của điểm bắt đầu và kết thúc
            const startX = startPoint.x;
            const startY = startPoint.y;
            const endX = endPoint.x;
            const endY = endPoint.y;

            // Vẽ hình chữ nhật với màu nền được chỉ định
            ctx.save();
            ctx.fillStyle =
              i % 2 === 0 ? "transparent" : colorsSet["chart-bg-even-line-bg"]; // Màu xen kẽ
            ctx.fillRect(
              startX,
              chartArea.top,
              endX - startX,
              chartArea.bottom - chartArea.top
            );
          }
        }
      },
    },
  ];

  return (
    <div className="flex flex-1 flex-col bg-chart-outbox-bg rounded-sm p-8 mx-2">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">{title}</h2>
        <div className="flex space-x-2 rounded-sm bg-gray-200 p-2">
          {["Day", "Week", "Month", "Year"].map((period) => (
            <button
              key={period}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                selectedPeriod === period
                  ? "bg-primary-5 text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
              onClick={() => handlePeriodChange(period as Period)}
            >
              {period}
            </button>
          ))}
        </div>
      </div>
      {/* Thông số */}
      <div className="flex justify-start">
        <div className="flex justify-between items-center">
          {data.datasets.map((item, index) => {
            const isPositiveChange = (item.percentageChange || 0) >= 0;
            return (
              <div
                key={item.label + index}
                id={item.label + index}
                className="flex items-start mr-8"
              >
                <span
                  className={`mt-2 w-2 h-2 rounded-full mr-2`}
                  style={{
                    background: item.borderColor,
                  }}
                ></span>
                <div>
                  <p className="text-gray-600">{item.label}</p>
                  <h2 className="text-xl font-semibold">
                    {item.value}
                    <span
                      className={`${
                        (item.percentageChange || 0) >= 0
                          ? "text-green-700"
                          : "text-red-700"
                      }
                      } ml-2 text-sm`}
                    >
                      {isPositiveChange ? "+" : "-"}
                      {Math.abs(item.percentageChange || 0)}%
                    </span>
                  </h2>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        {/* @ts-ignore */}
        <Line data={data} options={options} plugins={plugins} />
      </div>
    </div>
  );
};

export default RevenueOverTimeChart;
