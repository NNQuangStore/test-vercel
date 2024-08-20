import React from "react";
import ItemDashboard from "./item-dashboard";
import PieChartDashboard from "./pie-chart-dashboard";

export interface DashboardItem {
  icon: JSX.Element;
  title: string;
  value: number;
  timeFrame: string;
  percentageChange: string;
  isPositive: boolean;
  isCurrency?: boolean;
}

export interface PieChartData {
  data: number[];
  labels: string[];
  colors: string[];
}

interface DashboardProps {
  items: DashboardItem[];
  pieChartData: PieChartData;
}

const Dashboard: React.FC<DashboardProps> = ({ items, pieChartData }) => {
  return (
    <div className="flex flex-wrap max-xl:flex-col">
      <div className="flex flex-1 flex-wrap justify-start max-xl:order-2">
        {items.map((item, index) => (
          <ItemDashboard
            key={index}
            icon={item.icon}
            title={item.title}
            value={item.value}
            timeFrame={item.timeFrame}
            percentageChange={item.percentageChange}
            isPositive={item.isPositive}
            isCurrency={item.isCurrency}
          />
        ))}
      </div>
      <div className="max-lg:order-1">
        <PieChartDashboard
          data={pieChartData.data}
          labels={pieChartData.labels}
          colors={pieChartData.colors}
        />
      </div>
    </div>
  );
};

export default Dashboard;