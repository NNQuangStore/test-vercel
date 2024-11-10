import TimePeriodSelector from "@/components/TimePeriodSelector";
import { colorsSet } from "@/tailwind.config";
import { uniqueId } from "lodash";
import React from "react";
import { PieChartData } from "./common/dashboard";
import RBReportCustomerTableList from "./reminder-booking/rb-report-customer-table-list";
import RBRevenueOverTime from "./reminder-booking/rb-revenue-over-time";
import RBStatistics from "./reminder-booking/rb-statistics";
import uuid from "@/utils/uuid";

interface TabReminderBookingProps { }
export const TabReminderBooking: React.FC<TabReminderBookingProps> = () => {
  return (
    <div className="bg-white">
      <div className="flex justify-end py-4">
        <TimePeriodSelector white />
      </div>
      <RBStatistics />
      <RBRevenueOverTime data={chartData} pieData={mockPieChartData} />
      <RBReportCustomerTableList reports={mockReports} total={100} />
    </div>
  );
};

const mockPieChartData: PieChartData = {
  data: [200, 20],
  labels: ["Clicks", "Returning Clicks"],
  colors: ["#007185", "#002952"],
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
    timeBooking: "05-31-2020 23:25:45",
    discount: '$10.00',
    spent: "$200.00",
    shared: '2 times',
    newReferral: 'Marvin McKinney (234) 213-1345',
    remindersSent: 2,
    productsSold: {
      click: 10,
      soldAmountProducts: 5,
      income: 100,
      createdDate: 'Fri, 06-12-2024 10:00 AM',
      address: '15205 North Kierland Blvd. Suite 100, Scottsdale AZ, 85254',
      receiverName: 'Anne Hathaway',
      receiverPhone: '(345) 986-2346',
      arrivedDate: 'Sat, 06-22-2024',
      payment: {
        trans: '121',
        createdDate: '09-19-2024 10:30 AM',
        cardType: 'VISA / Master',
        authCode: 'TAS794',
        entryType: 'EMV',
        last4Card: '5687',
        amount: 89,
      },
      products: [
        {
          productId: uuid(),
          title: 'American Creator Framework',
          price: 100,
          discountValue: 20,
          discountType: 'MONEY',
          amount: 1,
          imageUrl: 'https://s3-alpha-sig.figma.com/img/b474/4383/576461868c8c3d9d21a4aca07796d498?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=D9NyxgF9L6hjDiIfvd71Yco0TE9UQOgY5E1bNhiQ39Zedi4JKMThTVT59G0Wk3EtkzKkjaJDZd4iINgg8zdQiEk3QbsXUzEgbQXA4TCkqDEcDQa3ek78OGT6Hfd5-HJxOb8f9f74APSZS0QW2P7qsuFDu8Hj2WelftU-J5Z0CMnVM0csmn~oaeu0zm8o8eWOkJ4x7Vbf4cDkSChwPULk5hNd1ZKT~-I42jPUnBuXE~MF-xN8vdME8axWhMuZ0DRzcJ2zujX~vwkfhvtdjeE-tLZNDOARXvX2e1EgjWZKUuXnZWFv85YovsYSYrhDwb~xqu2wA6unCcPGXctc~U~IfA__',
        },
        {
          productId: uuid(),
          title: 'Wholesale OEM 9000 Colors Nail Supplier Gel Nail Polish Set 15ml Private Label High Quality Nail Gel Polish',
          price: 5,
          amount: 4,
          imageUrl: 'https://s3-alpha-sig.figma.com/img/96b5/0c0f/b18678d6ec2ac87021fc24282cf0dbb2?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=cgwb5rwWhEsq2yY-LAq-fTqGszkBskTBdxvqsB0ehy4ZoOc5xRA~sT2bCBwAk-csLxfxm1ziujl5lxVV0KWbOiV-PaHZt5tUR58m2dFq4-71RqoZfDU34rGeSZAjsWwnyMYWqyJr1THLmir6qFdcWnc5s3-gP2YbXziJMilzGj2a4Q1facDBRE6Lnc9SLB7PiTyNw~pt9i8mzVnZh25cyPHQKOHdsQZyotw0FqeIBZARxQ0x2AIYv~83mljB35RZ1AyyUwxYZyW9MfcOm6uqgv-l1uMyyOMUAnP8NNXuMl2phCr8mxRWwtsR~DgsB~6ZlKh-f6YiwbwuUWZ-PhjMGw__',
        },
      ],
    },
    coupons: {
      discountValue: 5,
      discountType: 'PERCENT',
    }
  },
];

