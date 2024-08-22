"use client";
import Icon from "@/assets/icons";
import Tabs, { ItemCustomTabsProps } from "@/components/Tabs";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { TABS_TAB_KEY } from "./ui/constant";
import AutoTab from "./ui/AutoTab";
import HolidayTab from "./ui/HolidayTab";
import { PageHeader } from "@/components/Header/page-header";
import { EmailCampaignTab } from "./ui/EmailTab";
import { SmsCampaignTab } from "./ui/SmsTab";

const items: ItemCustomTabsProps[] = [
  {
    key: TABS_TAB_KEY.SMS_TAB,
    label: "SMS Campaign",
    children: <SmsCampaignTab/>,
    icon: "tabSms",
  },
  {
    key: TABS_TAB_KEY.EMAIL_TAB,
    label: "Email Campaign",
    children: <EmailCampaignTab/>,
    icon: "tabMail",
  },
  {
    key: TABS_TAB_KEY.AUTO_TAB,
    label: "Auto Marketing",
    children: <AutoTab />,
    icon: "tabAutoSend",
  },
  {
    key: TABS_TAB_KEY.HOLIDAY_TAB,
    label: "Auto Marketing for the Holiday Season",
    children: <HolidayTab />,
    icon: "tabHoliday",
  },
];

export default function Page() {
  const { shop_id = '' } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") || TABS_TAB_KEY.SMS_TAB;

  const handleTabChange = (key: string) => {
    router.push(`/account/salon/${shop_id}/marketing?tab=${key}`);
  };

  return (
    <div className="p-6 bg-primary-bg-0">
      <PageHeader
      title="Citron Organic Nail Lounge Salon"
      subtitle="Marketing"
      className="flex pl-0 !pt-0 ml-0"
      />
      <div className="px-6 pb-12 bg-neutral-1">
        <Tabs activeKey={tab} items={items} onChange={handleTabChange} />
      </div>
    </div>
  );
}
