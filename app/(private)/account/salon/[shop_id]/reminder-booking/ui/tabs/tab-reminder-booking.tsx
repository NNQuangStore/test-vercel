import React from "react";
import RBReportCustomerTableList from "./reminder-booking/rb-report-customer-table-list";
import { colorsSet } from "@/tailwind.config";
import RBRevenueOverTime from "./reminder-booking/rb-revenue-over-time";
import IcClick from "@/assets/icons/icClick";
import IcGrossSale from "@/assets/icons/icGrossSale";
import IcShare from "@/assets/icons/icShare";
import IcTransaction from "@/assets/icons/icTransaction";
import Dashboard, { DashboardItem, PieChartData } from "./common/dashboard";
import { uniqueId } from "lodash";

interface TabReminderBookingProps {}
export const TabReminderBooking: React.FC<TabReminderBookingProps> = () => {
  return (
    <div className="bg-white">
      <Dashboard items={mockItems} pieChartData={mockPieChartData} />
      <RBRevenueOverTime data={chartData} />
      <RBReportCustomerTableList reports={mockReports} total={100}/>
    </div>
  );
};

const mockItems: DashboardItem[] = [
  {
    icon: <IcClick className="w-6 h-6" />,
    title: "Total Clicks",
    value: 400,
    timeFrame: "24h",
    percentageChange: "+15.12%",
    isPositive: true,
  },
  {
    icon: <IcTransaction className="w-6 h-6" />,
    title: "Transactions",
    value: 400,
    timeFrame: "24h",
    percentageChange: "+15.12%",
    isPositive: true,
  },
  {
    icon: <IcShare className="w-6 h-6" />,
    title: "Share",
    value: 400,
    timeFrame: "24h",
    percentageChange: "-15.12%",
    isPositive: false,
  },
  {
    icon: <IcGrossSale className="w-6 h-6" />,
    title: "Gross Sale",
    value: 259765.24,
    timeFrame: "24h",
    percentageChange: "+15.12%",
    isPositive: true,
    isCurrency: true,
  },
];

const mockPieChartData: PieChartData = {
  data: [200, 200],
  labels: ["Clicks", "Returning Clicks"],
  colors: ["#36A2EB", "#4BC0C0"],
};

const chartData = {
  labels: [
    "1 Oct",
    "3 Oct",
    "7 Oct",
    "10 Oct",
    "14 Oct",
    "20 Oct",
    "23 Oct",
    "27 Oct",
    "30 Oct",
  ],
  datasets: [
    {
      type: "line",
      label: "R.O.I",
      data: [10, 12, 10, 9, 8, 10, 8, 9, 10],
      borderColor: colorsSet["chart-line-orange"],
      backgroundColor: colorsSet["chart-line-orange"],
      fill: false,
      tension: 0.4,
      pointBorderColor: colorsSet["chart-line-orange"],
      pointBackgroundColor: colorsSet["chart-line-orange"],
      yAxisID: "y1",
      value: "10%",
      percentageChange: -10.5,
    },
    {
      type: "bar",
      label: "Total Gross Sale",
      data: [
        250000, 300000, 220546.78, 280000, 290000, 320000, 260000, 270000,
        330000,
      ],
      backgroundColor: colorsSet["secondary-3"],
      borderColor: colorsSet["secondary-3"],
      borderRadius: 0,
      barThickness: 40,
      value: "$200,000,000.00",
      percentageChange: -10.5,
    },
  ],
};

const mockReports = [
  {
    key: uniqueId(),
    customerName: "Marielle Wigington",
    phone: "(671) 555-0110",
    transaction: "123",
    services: "Acrylic Nails",
    staffs: "Tyra Dhillon",
    depositAmount: "$120.00",
    roi: "10%",
    timeBooking: "05-31-2020 23:25:45",
  },
  {
    key: uniqueId(),
    customerName: "Cyndy Lillibridge",
    phone: "(270) 555-0117",
    transaction: "122",
    services: "Shellac Manicure/Pedicure",
    staffs: "Marielle Wigington",
    depositAmount: "$100.00",
    roi: "10%",
    timeBooking: "05-30-2020 23:25:45",
  },
  {
    key: uniqueId(),
    customerName: "Darcel Ballentine",
    phone: "(308) 555-0121",
    transaction: "121",
    services: "Sculpted Nails",
    staffs: "Chantal Shelburne",
    depositAmount: "$50.00",
    roi: "10%",
    timeBooking: "06-03-2020 23:25:45",
  },
  {
    key: uniqueId(),
    customerName: "Freida Varnes",
    phone: "(684) 555-0102",
    transaction: "120",
    services: "Nail Enhancements",
    staffs: "Darcel Ballentine",
    depositAmount: "$50.00",
    roi: "10%",
    timeBooking: "06-10-2020 23:25:45",
  },
  {
    key: uniqueId(),
    customerName: "Janetta Rotolo",
    phone: "(480) 555-0103",
    transaction: "119",
    services: "Chrome Nails",
    staffs: "Maryland Winkles",
    depositAmount: "$50.00",
    roi: "10%",
    timeBooking: "06-01-2020 23:25:45",
  },
  {
    key: uniqueId(),
    customerName: "Marci Senter",
    phone: "(302) 555-0107",
    transaction: "118",
    services: "Pedicure",
    staffs: "Cyndy Lillibridge",
    depositAmount: "$50.00",
    roi: "10%",
    timeBooking: "06-09-2020 23:25:45",
  },
  {
    key: uniqueId(),
    customerName: "Chieko Chute",
    phone: "(704) 555-0127",
    transaction: "117",
    services: "Almond Nails",
    staffs: "Phyllis Godley",
    depositAmount: "$50.00",
    roi: "10%",
    timeBooking: "05-24-2020 23:25:45",
  },
  {
    key: uniqueId(),
    customerName: "Leatrice Handler",
    phone: "(207) 555-0119",
    transaction: "116",
    services: "Nail Polish Change",
    staffs: "Brittni Lando",
    depositAmount: "$50.00",
    roi: "10%",
    timeBooking: "06-06-2020 23:25:45",
  },
  {
    key: uniqueId(),
    customerName: "Phyllis Godley",
    phone: "(208) 555-0112",
    transaction: "115",
    services: "Nail Repair",
    staffs: "Lauralee Quintero",
    depositAmount: "$50.00",
    roi: "10%",
    timeBooking: "06-05-2020 23:25:45",
  },
  {
    key: uniqueId(),
    customerName: "Chantal Shelburne",
    phone: "(629) 555-0129",
    transaction: "114",
    services: "Nail Art",
    staffs: "Charolette Hanlin",
    depositAmount: "$50.00",
    roi: "10%",
    timeBooking: "05-25-2020 23:25:45",
  },
];

