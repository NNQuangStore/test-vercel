"use client";

import { Col, Layout, Row } from "antd";
import Stats, { mockupDataStat } from "./ui/stats";
import Income, { incomeSourcesData } from "./ui/income";
import Revenue from "./ui/revenue";
import TableTop, { mockTableTopData } from "./ui/tabletop";
const { Content, Footer } = Layout;

export default function Page() {
  return (
    <Layout>
      <Content className="p-4">
        <Stats data={mockupDataStat}/>
        <div className="flex my-2 max-md:flex-col">
          <Revenue
            title="Revenue Over Time"
            // @ts-ignore
            data={chartData}
            selectedPeriod="Month"
            highlightedDataPointIndex={1}
          />
          <Income data={incomeSourcesData}/>
        </div>
        {/* @ts-ignore */}
        <TableTop data={mockTableTopData}/>
      </Content>
      <Footer className="text-center">Copyright ©2024. All rights reserved</Footer>
    </Layout>
  );
}
const chartData = {
  labels: ["1", "3", "7", "10", "14", "20", "23", "27", "30"],
  datasets: [
    {
      label: "Total Revenue",
      data: [120, 180, 90, 90, 140, 90, 120, 180, 90],
      // @ts-ignore
      backgroundColor: (context) => {
        const ctx = context.chart.ctx;
        const gradient = ctx.createLinearGradient(0, 0, 0, 400); 
        gradient.addColorStop(0, '#0029522e'); // Màu bắt đầu (trên cùng)
        gradient.addColorStop(1, '#FFFFFF1A'); // Màu kết thúc (dưới cùng)
        return gradient;
      },
      borderColor: "#007185",
      fill: true,
      value: "$259,765.24",
      percentageChange: -10.5,
    },
    {
      label: "Total Staff's Salary",
      data: [80, 120, 50, 120, 50, 50, 80, 80, 90],
      backgroundColor: "#F065481d",
      borderColor: "#F06548",
      fill: false,
      value: "$180,000.00",
      percentageChange: -10.5,
    },
  ],
};
