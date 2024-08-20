import Select from "@/components/Select";
import { colorsSet } from "@/tailwind.config";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Pie } from "react-chartjs-2";

interface IOverviewItemChart {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string[];
    borderWidth: number;
  }[];
}

interface OverviewChartProps {
  data: IOverviewItemChart;
}

const OverviewChart: React.FC<OverviewChartProps> = ({ data }) => {
  const chartData = data;
  const options = {
    tooltips: {
      enabled: false,
    },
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
  const optionSelect = [
    { value: "Day", label: "Day" },
    { value: "Week", label: "Week" },
    { value: "Month", label: "Month" },
    { value: "Year", label: "Year" },
  ];

  const onChangePeriod = (type?: string) => {};

  return (
    <div className=" bg-white rounded-sm p-4 my-2">
      <div className="flex flex-nowrap items-center">
        <div className="h-48">
          {/* @ts-ignore */}
          <Pie data={chartData} options={options} plugins={[ChartDataLabels]}/>
        </div>
        <div className="flex flex-col pl-6">
          <Select
            options={optionSelect}
            onChange={onChangePeriod}
            value="Week"
          />
          <div className="flex items-center pt-6">
            <div className="w-2 h-2 bg-primary-4 mr-2" />
            <div>Credit Card</div>
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-success-2 mr-2" />
            <div>Cash</div>
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-waring-1 mr-2" />
            <div>Gift Card</div>
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-other-2 mr-2" />
            <div>Loyalty Point</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewChart;

export const mockupDataOverviewChart: IOverviewItemChart = {
  labels: ["Credit Card", "Cash", "Gift Card", "Loyalty Point"],
  datasets: [
    {
      label: "Week",
      data: [100, 300, 50, 200],
      backgroundColor: [
        colorsSet["primary-4"],
        colorsSet["success-2"],
        colorsSet["waring-1"],
        colorsSet["other-2"],
      ],
      borderWidth: 2,
    },
  ],
};
