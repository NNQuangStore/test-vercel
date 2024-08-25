import Button from "@/components/Button";
import React from "react";
import OverviewChart, { mockupDataOverviewChart } from "./overviewchart";
import StatisticsItemChart, {
  StatisticsItemChartProps,
} from "./statistics-item-chart";
import { mockupChartData } from "@/app/(private)/(dashboard)/ui/stats";
import { Col } from "antd";
import DateRangePickerComponent from "./date-range-picker";
import { Dayjs } from "dayjs";

type StatisticsDataKeys = "employee" | "tickets" | "customer" | "sms_sent";

interface StatisticsProps {
  statisticsData: {
    [keys in StatisticsDataKeys]: StatisticsItemChartProps;
  };
  onAddEmployee: () => void;
  onAddCustomer: () => void;
  onChangeDateRangePicker: (
    dates: null | (Dayjs | null)[],
    dateStrings: string[]
  ) => void;
}

const Statistics: React.FC<StatisticsProps> = ({
  statisticsData,
  onAddEmployee,
  onAddCustomer,
  onChangeDateRangePicker,
}) => {
  return (
    <div className="mx-auto p-4">
      <div className="flex flex-nowrap justify-between">
        <h2 className="text-xl font-semibold mb-4">Statistics</h2>
        <div className="flex gap-2">
          <DateRangePickerComponent onChange={onChangeDateRangePicker} />
          <Button primary icon="plus" onClick={onAddEmployee}>
            Add Employee
          </Button>
          <Button primary icon="plus" onClick={onAddCustomer}>
            Add Customer
          </Button>
        </div>
      </div>
      <div className="flex flex-nowrap justify-between">
        <div className="flex flex-1 flex-wrap mr-2 ">
          {Object?.values(statisticsData).map(
            (data: StatisticsItemChartProps, index, arr) => (
              <StatisticsItemChart
                key={index + data.title}
                title={data.title}
                value={data.value}
                chartData={data.chartData}
              />
            )
          )}
        </div>
        <OverviewChart data={mockupDataOverviewChart} />
      </div>
    </div>
  );
};

export default Statistics;

export const mockupDataStatistic = {
  employee: {
    title: "Employee",
    value: 400,
    chartData: mockupChartData,
  },
  tickets: {
    title: "Tickets",
    value: 2400,
    chartData: mockupChartData,
  },
  customer: {
    title: "Customer",
    value: 800,
    chartData: mockupChartData,
  },
  sent_sms: {
    title: "SMS Sent",
    value: 1000,
    chartData: mockupChartData,
  },
};
