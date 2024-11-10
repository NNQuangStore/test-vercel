"use client";
import React, { useState } from "react";
import { colorsSet } from "@/tailwind.config";
import "./styles.css";
import { TabReminderBooking } from "./ui/tabs/tab-reminder-booking";
import { TabProductsAttached } from "./ui/tabs/tab-products-attached";
import { TabSettingReminderBooking } from "./ui/tabs/tab-setting-reminder-booking";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { REMINDER_TABS_TAB_KEY } from "./ui/contants";
import Tabs, { ItemCustomTabsProps } from "@/components/Tabs";

const tabItems: ItemCustomTabsProps[] = [
  {
    key: REMINDER_TABS_TAB_KEY.REMINDER_BOOKING_TAB,
    icon: 'tabReminderBooking',
    label: "Reminder Booking",
    children: <TabReminderBooking />,
  },
  {
    key: REMINDER_TABS_TAB_KEY.PRODUCTS_ATTACHED_TAB,
    icon: 'tabProductsAttached',
    label: "Products Attached",
    children: <TabProductsAttached />,
  },
  {
    key: REMINDER_TABS_TAB_KEY.SETTING_REMINDER_BOOKING,
    icon: 'tabSettingReminderBooking',
    label: "Setting Reminder Booking",
    children: <TabSettingReminderBooking />,
  },
];
export default function Page() {
  const { shop_id = '' } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") || REMINDER_TABS_TAB_KEY.REMINDER_BOOKING_TAB;

  const handleTabChange = (key: string) => {
    router.push(`/account/salon/${shop_id}/reminder-booking?tab=${key}`);
  };


  return (
    <div className="flex flex-col min-h-screen bg-white px-4">
      <Tabs activeKey={tab} items={tabItems} onChange={handleTabChange} tabBarStyle={{ margin: 0 }} />
    </div>
  );
}
