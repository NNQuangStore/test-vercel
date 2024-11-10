import IcClick from "@/assets/icons/icClick";
import IcGrossSale from "@/assets/icons/icGrossSale";
import IcShare from "@/assets/icons/icShare";
import IcTransaction from "@/assets/icons/icTransaction";
import TimePeriodSelector from "@/components/TimePeriodSelector";
import { uniqueId } from "lodash";
import React from "react";
import { DashboardItem, PieChartData } from "./common/dashboard";
import PAReportCustomerTableList from "./products-attached/pa-report-customer-table-list";
import RBStatistics from "./products-attached/rb-statistics";

interface TabProductsAttached { }
export const TabProductsAttached: React.FC<TabProductsAttached> = () => {
  return (
    <div className="bg-white">
      <div className="flex justify-end py-4">
        <TimePeriodSelector white />
      </div>
      <RBStatistics />
      <PAReportCustomerTableList reports={mockReports} total={100} />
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
  labels: ["User Access", "Shared Access"],
  colors: ["#36A2EB", "#4BC0C0"],
};

const getRandomStatus = () => Math.floor(Math.random() * 2);

export const mockReports = [
  {
    key: uniqueId(),
    customerName: "Marielle Wigington",
    phone: "(671) 555-0110",
    address: "123 Main St",
    transaction: "123",
    product: "Acrylic Nails",
    price: 120.00,
    transactionTime: "05-31-2020 23:25:45",
    deliveriedTime: "05-31-2020 23:25:45",
    status: getRandomStatus(),
  },
  {
    key: uniqueId(),
    customerName: "Cyndy Lillibridge",
    phone: "(270) 555-0117",
    address: "456 Elm St",
    transaction: "122",
    product: "Shellac Manicure/Pedicure",
    price: 100.00,
    transactionTime: "05-30-2020 23:25:45",
    deliveriedTime: "05-30-2020 23:25:45",
    status: getRandomStatus(),
  },
  {
    key: uniqueId(),
    customerName: "Darcel Ballentine",
    phone: "(308) 555-0121",
    address: "789 Oak St",
    transaction: "121",
    product: "Sculpted Nails",
    price: 50.00,
    transactionTime: "06-03-2020 23:25:45",
    deliveriedTime: "06-03-2020 23:25:45",
    status: getRandomStatus(),
  },
  {
    key: uniqueId(),
    customerName: "Freida Varnes",
    phone: "(684) 555-0102",
    address: "101 Pine St",
    transaction: "120",
    product: "Nail Enhancements",
    price: 50.00,
    transactionTime: "06-10-2020 23:25:45",
    deliveriedTime: "06-10-2020 23:25:45",
    status: getRandomStatus(),
  },
  {
    key: uniqueId(),
    customerName: "Janetta Rotolo",
    phone: "(480) 555-0103",
    address: "202 Birch St",
    transaction: "119",
    product: "Chrome Nails",
    price: 50.00,
    transactionTime: "06-01-2020 23:25:45",
    deliveriedTime: "06-01-2020 23:25:45",
    status: getRandomStatus(),
  },
  {
    key: uniqueId(),
    customerName: "Marci Senter",
    phone: "(302) 555-0107",
    address: "303 Cedar St",
    transaction: "118",
    product: "Pedicure",
    price: 50.00,
    transactionTime: "06-09-2020 23:25:45",
    deliveriedTime: "06-09-2020 23:25:45",
    status: getRandomStatus(),
  },
  {
    key: uniqueId(),
    customerName: "Chieko Chute",
    phone: "(704) 555-0127",
    address: "404 Spruce St",
    transaction: "117",
    product: "Almond Nails",
    price: 50.00,
    transactionTime: "05-24-2020 23:25:45",
    deliveriedTime: "05-24-2020 23:25:45",
    status: getRandomStatus(),
  },
  {
    key: uniqueId(),
    customerName: "Leatrice Handler",
    phone: "(207) 555-0119",
    address: "505 Walnut St",
    transaction: "116",
    product: "Nail Polish Change",
    price: 50.00,
    transactionTime: "06-06-2020 23:25:45",
    deliveriedTime: "06-06-2020 23:25:45",
    status: getRandomStatus(),
  },
  {
    key: uniqueId(),
    customerName: "Phyllis Godley",
    phone: "(208) 555-0112",
    address: "606 Maple St",
    transaction: "115",
    product: "Nail Repair",
    price: 50.00,
    transactionTime: "06-05-2020 23:25:45",
    deliveriedTime: "06-05-2020 23:25:45",
    status: getRandomStatus(),
  },
  {
    key: uniqueId(),
    customerName: "Chantal Shelburne",
    phone: "(629) 555-0129",
    address: "707 Chestnut St",
    transaction: "114",
    product: "Nail Art",
    price: 50.00,
    transactionTime: "05-25-2020 23:25:45",
    deliveriedTime: "05-25-2020 23:25:45",
    status: getRandomStatus(),
  },
];