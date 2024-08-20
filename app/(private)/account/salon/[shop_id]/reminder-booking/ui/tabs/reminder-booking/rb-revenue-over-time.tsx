import { Period } from "@/app/(private)/(dashboard)/ui/revenue";
import { colorsSet } from "@/tailwind.config";
import { formatMoney, formatPercent } from "@/utils/format";
import {
  BarElement,
  CategoryScale,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";
import React from "react";
import { Bar } from "react-chartjs-2";
import "tailwindcss/tailwind.css";
import PeriodSelector from "../common/period-selector";
import RBRevenueOverTimeDashboard from "./rb-revenue-over-time-dashboard";

const options = {
  responsive: true,
  interaction: {
    mode: "index",
    intersect: false,
  },
  scales: {
    x: {
      grid: {
        color: "transparent",
      },
    },
    y: {
      type: "linear",
      display: true,
      position: "left",
      ticks: {
        callback: (value: number) => {
          return `$${value / 1000}k`;
        },
      },
    },
    y1: {
      type: "linear",
      display: true,
      position: "right",
      ticks: {
        callback: (value: any) => {
          return `${value}%`;
        },
      },
      grid: {
        drawOnChartArea: false,
      },
    },
  },
  plugins: {
    tooltip: {
      callbacks: {
        label: (tooltipItem: {
          dataset: { label: string };
          datasetIndex: number;
          raw: number;
        }) => {
          let label = tooltipItem.dataset.label || "";
          if (label) {
            label += ": ";
          }
          if (tooltipItem.datasetIndex === 0) {
            label += `${formatPercent(tooltipItem.raw, false, 1)}`;
          } else {
            label += `${formatMoney(tooltipItem.raw)}`;
          }
          return label;
        },
      },
    },
    legend: {
      display: false,
    },
  },
};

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
interface RBRevenueOverTimeProps {
  data: ChartData;
}
const RBRevenueOverTime: React.FC<RBRevenueOverTimeProps> = ({ data }) => {
  const handlePeriodChange = (period: Period) => {
    // Xử lý logic khi chọn khoảng thời gian (ví dụ: gọi API để lấy dữ liệu mới)
    console.log("Selected period:", period);
  };
  return (
    <div className="mt-6 p-8 bg-chart-outbox-bg">
      <div className="flex justify-between">
        <h2 className="text-xl font-semibold">Revenue Over Time</h2>
        <PeriodSelector callback={handlePeriodChange} />
      </div>
      <div className="flex items-center mb-4">
        <div className="flex justify-between items-center">
          {data.datasets.toReversed().map((item, index) => {
            const isPositiveChange = (item.percentageChange || 0) >= 0;
            return (
              <RBRevenueOverTimeDashboard
                key={item.label + index}
                label={item.label}
                value={item.value}
                borderColor={item.borderColor}
                percentageChange={item.percentageChange}
                isPositiveChange={isPositiveChange}
              />
            );
          })}
        </div>
      </div>
      <Bar
        data={data}
        // @ts-ignore
        options={options}
        plugins={[
          {
            //Vẽ line dash
            id: "annotationline",
            beforeDraw: (chart) => {
              //@ts-ignore
              if (chart.tooltip?._active?.length) {
                //@ts-ignore
                let x = chart.tooltip._active[0].element.x;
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
          CategoryScale,
          LinearScale,
          BarElement,
          Title,
          Tooltip,
          Legend,
          PointElement,
          LineElement,
        ]}
      />
    </div>
  );
};

export default RBRevenueOverTime;
