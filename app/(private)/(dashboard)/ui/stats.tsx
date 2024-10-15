import { Col, Row } from "antd";

import IcAccount from "@/assets/icons/icAccount";
import IcMoney from "@/assets/icons/icMoney";
import IcTransaction from "@/assets/icons/icTransaction";
import { formatMoney, formatNumber } from "@/utils/format";
import { IDashboardSummaryResData } from "../services/getDashboardSummary";
import StatsCard, {
  ChartDataPoint
} from "./components/statscard";
import TimePeriodSelector, { TimePeriodType } from "@/components/TimePeriodSelector";
import { Dayjs } from "dayjs";

interface StatsProps {
  data?: IDashboardSummaryResData;
  onChangeDate?: (startDate: Dayjs, endDate: Dayjs) => void;
}
export default function Stats({ data, onChangeDate = () => undefined }: StatsProps) {
  return (
    <Col className="mx-2">
      <Row className="relative text-white p-8 rounded-tl-sm rounded-tr-sm bg-cover bg-[url('/images/dashboard_banner.png')] min-h-40">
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
        <div className="absolute bottom-[8px] right-[8px]">
          <TimePeriodSelector onChangeDate={onChangeDate} />
        </div>
      </Row>
      <Row className="rounded-bl-sm rounded-br-sm bg-white width-full p-4">
        <Col
          span={12}
          lg={8}
          className={`border-r-2 border-r-gray-200 max-lg:border-r-0`}
        >
          <StatsCard
            icon={<IcAccount className="w-6 h-6" />}
            title={'Total Account'}
            value={formatNumber(data?.totalAccount)}
            percentageChange={0}
            chartData={mockupChartData}
          />
        </Col>
        <Col
          span={12}
          lg={8}
          className={`border-r-2  border-r-gray-200`}
        >
          <StatsCard
            icon={<IcTransaction className="w-6 h-6" />}
            title={'Total Transaction'}
            value={formatNumber(data?.totalTransaction)}
            percentageChange={0}
            chartData={mockupChartData}
          />
        </Col>
        <Col
          span={12}
          lg={8}
        >
          <StatsCard
            icon={<IcMoney className="w-6 h-6" />}
            title={"Total Incomes"}
            value={formatMoney(data?.totalIncomes)}
            percentageChange={0}
            chartData={mockupChartData}
          />
        </Col>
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
