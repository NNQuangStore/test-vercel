import { Col, Row } from "antd";

import IcAccount from "@/assets/icons/icAccount";
import IcMoney from "@/assets/icons/icMoney";
import IcSalary from "@/assets/icons/icSalary";
import IcTransaction from "@/assets/icons/icTransaction";
import StatsCard, {
  ChartDataPoint,
  StatsCardProps,
} from "./components/statscard";

type DataKeys = "account" | "transaction" | "income" | "salary";

interface StatsProps {
  data: {
    [keys in DataKeys]: StatsCardProps;
  };
}
export default function Stats({ data }: StatsProps) {
  return (
    <Col className="mx-2">
      <Row className="text-white p-8 rounded-tl-sm rounded-tr-sm bg-cover bg-[url('/images/dashboard_banner.png')] min-h-40">
        <div className="flex">
          <div className="flex flex-col pb-2 flex-end">
            <span className="text-2xl font-bold mb-2 font-[Antonio] text-primary-bg-1">
              Welcome to Ontiloo Admin!
            </span>
            <span className="font-[Poppins] text-primary-bg-3">
              Wishing you a pleasant experience
            </span>
            <div className="bg-primary-bg-3 h-0.5 w-full mt-1" />
          </div>
        </div>
      </Row>
      <Row className="rounded-bl-sm rounded-br-sm bg-white width-full p-4">
        {Object?.values(data).map((data: StatsCardProps, index, arr) => (
          <Col
            key={index}
            span={12}
            lg={6}
            className={`${
              index !== arr.length - 1 ? "border-r-2  border-r-gray-200" : ""
            } ${index == 1 ? "max-lg:border-r-0" : ""}`}
          >
            <StatsCard
              icon={data.icon}
              title={data.title}
              value={data.value}
              percentageChange={data.percentageChange}
              chartData={data.chartData}
            />
          </Col>
        ))}
      </Row>
    </Col>
  );
}

export const mockupChartData: ChartDataPoint[] = [
  { name: "1", value: 10 },
  { name: "2", value: 180 },
  { name: "3", value: 120 },
  { name: "4", value: 160 },
  { name: "5", value: 140 },
  { name: "6", value: 250 },
  { name: "7", value: 70 },
  { name: "8", value: 300 },
];

export const mockupDataStat = {
  account: {
    icon: <IcAccount className="w-6 h-6" />,
    title: "Total Account",
    value: 1000,
    percentageChange: 15.2,
    chartData: mockupChartData,
  },
  transaction: {
    icon: <IcTransaction className="w-6 h-6" />,
    title: "Total Transaction",
    value: 1500,
    percentageChange: -5.2,
    chartData: mockupChartData,
  },
  income: {
    icon: <IcMoney className="w-6 h-6" />,
    title: "Total Incomes",
    value: "$259,765.24",
    percentageChange: 5.89,
    chartData: mockupChartData,
  },
  salary: {
    icon: <IcSalary className="w-6 h-6" />,
    title: "Total Staff's Salary",
    value: "$180,000.00",
    percentageChange: 7.3,
    chartData: mockupChartData,
  },
};
