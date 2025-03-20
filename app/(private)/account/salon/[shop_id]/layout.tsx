"use client";

import React, { useMemo, useState } from "react";

import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { Button, Layout, Menu, MenuProps } from "antd";
import { Poppins } from "next/font/google";
import { useParams, usePathname, useRouter } from "next/navigation";
import NavIcon from "../../[account_id]/ui/NavIcons";
import SalonContextProvider from "../services/useDetailContext";

const { Content, Sider } = Layout;

const poppins = Poppins({
  weight: "500",
  subsets: ["latin"],
});

type MenuItem = Required<MenuProps>["items"][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
  disabled?: boolean
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
    disabled,
  } as MenuItem;
}
const items: MenuItem[] = [
  getItem("Salon Information", "", NavIcon.InfoIcon),
  getItem("Employees", "employees", NavIcon.StaffIcon),
  getItem("Customers", "customers", NavIcon.CustomerIcon),
  getItem("Coupons", "coupons", NavIcon.CouponIcon),
  getItem("Gift Cards", "gift-cards", NavIcon.GiftCardIcon),
  getItem("Marketing", "marketing", NavIcon.MarketingIcon),
  getItem("Promotion", "promotion", NavIcon.PromotionIcon, undefined, true),
  getItem("Reminder Booking", "reminder-booking", NavIcon.ReminderBookingIcon),
  getItem("Setting", "setting", NavIcon.SettingIcon),
  getItem("Report SMS", "report-sms", NavIcon.ReportSmsIcon),
];
const navStyle = {
  ...poppins.style,
  height: "100%",
  borderRight: 0,
  background: "transparent",
};
const MenuNav = () => {
  const { shop_id = "" } = useParams();
  const router = useRouter();
  const pathName = usePathname();

  const defaultSelectedKeys = useMemo(() => {
    if (pathName.includes("/employees")) return ["employees"];
    if (pathName.includes("/customers")) return ["customers"];
    if (pathName.includes("/coupons")) return ["coupons"];
    if (pathName.includes("/marketing")) return ["marketing"];
    if (pathName.includes("/promotion")) return ["promotion"];
    if (pathName.includes("/reminder-booking")) return ["reminder-booking"];
    if (pathName.includes("/setting")) return ["setting"];
    if (pathName.includes("/report-sms")) return ["report-sms"];
    return [""];
  }, [pathName]);

  const activeKey = useMemo(() => {
    if (pathName.includes("/employees")) return "employees";
    if (pathName.includes("/customers")) return "customers";
    if (pathName.includes("/coupons")) return "coupons";
    if (pathName.includes("/marketing")) return "marketing";
    if (pathName.includes("/promotion")) return "promotion";
    if (pathName.includes("/reminder-booking")) return "reminder-booking";
    if (pathName.includes("/setting")) return "setting";
    if (pathName.includes("/report-sms")) return "report-sms";
  }, [pathName]);

  return (
    <Menu
      theme="dark"
      mode="inline"
      defaultSelectedKeys={defaultSelectedKeys}
      style={navStyle}
      items={items}
      activeKey={activeKey}
      className="side-bar-items"
      onClick={(e) => router.push(`/account/salon/${shop_id}/${e.key}`)}
    />
  );
};

export default function PageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [collapsed, setCollapsed] = useState(true);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Layout className="h-[calc(100vh-64px)]">
      <Sider
        width={240}
        collapsible
        collapsed={collapsed}
        onCollapse={toggleSidebar}
        trigger={null}
        className="ant-custom-sidebar !bg-[#18191B]"
      >
        <div className="absolute top-4 -right-4 z-10">
          <Button
            shape="circle"
            icon={collapsed ? <RightOutlined /> : <LeftOutlined />}
            onClick={toggleSidebar}
            className="bg-white text-black shadow-lg hover:bg-gray-100 rounded-full"
          />
        </div>
        <MenuNav />
      </Sider>
      <Content className="flex-1 overflow-auto">
        <SalonContextProvider>{children}</SalonContextProvider>
      </Content>
    </Layout>
  );
}
