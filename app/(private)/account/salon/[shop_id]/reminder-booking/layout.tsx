"use client";
import React, { useState } from "react";
import { Tabs } from "antd";
import IcReminder from "@/assets/icons/icReminder";
import IcCart from "@/assets/icons/icCart";
import IcSetting from "@/assets/icons/icSetting";
import { colorsSet } from "@/tailwind.config";
import "./styles.css";
import { TabReminderBooking } from "./ui/tabs/tab-reminder-booking";
import { TabProductsAttached } from "./ui/tabs/tab-products-attached";
import { TabSettingReminderBooking } from "./ui/tabs/tab-setting-reminder-booking";

const { TabPane } = Tabs;

const tabItems = [
  {
    key: "1",
    icon: IcReminder,
    label: "Reminder Booking",
    component: <TabReminderBooking />,
  },
  {
    key: "2",
    icon: IcCart,
    label: "Products Attached",
    component: <TabProductsAttached />,
  },
  {
    key: "3",
    icon: IcSetting,
    label: "Setting Reminder Booking",
    component: <TabSettingReminderBooking/>,
  },
];

export default function ReminderBooking() {
  const [activeKey, setActiveKey] = useState("3");

  const handleTabChange = (key: string) => {
    setActiveKey(key);
  };

  const renderTab = (item: typeof tabItems[0]) => (
    <div className="flex flex-row flex-nowrap items-center">
      <item.icon fill={activeKey === item.key ? colorsSet["secondary-2"] : "black"} />
      <span
        className={`ml-2 ${
          activeKey === item.key ? "text-secondary-2 font-semibold" : ""
        }`}
      >
        {item.label}
      </span>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen bg-white px-4">
      <Tabs
        activeKey={activeKey}
        onChange={handleTabChange}
        tabBarStyle={{
          borderBottom: "1px solid #e8e8e8",
          paddingTop: 10,
        }}
        tabBarExtraContent={{
          left: <div className="w-full border-b border-secondary-2 " />,
        }}
      >
        {tabItems.map(item => (
          <TabPane tab={renderTab(item)} key={item.key}>
            {item.component}
          </TabPane>
        ))}
      </Tabs>
    </div>
  );
}