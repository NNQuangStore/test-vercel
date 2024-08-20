"use client";
import Icon from "@/assets/icons";
import Tabs, { ItemCustomTabsProps } from "@/components/Tabs";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { TABS_TAB_KEY } from "./ui/constant";
import AutoTab from "./ui/AutoTab";
import HolidayTab from "./ui/HolidayTab";

const items: ItemCustomTabsProps[] = [
  {
    key: TABS_TAB_KEY.SMS_TAB,
    label: "SMS Campaign",
    children: "SMS Campaign Content",
    icon: "tabSms",
  },
  {
    key: TABS_TAB_KEY.EMAIL_TAB,
    label: "Email Campaign",
    children: "Email Campaign Content",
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
      <div className="flex gap-4">
        <div className="h-9 flex items-center">
          <Icon type="arrowLeftBackpage" />
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-text-5 font-semibold text-[24px]">
            Citron Organic Nail Lounge Salon
          </div>
          <div className="text-text-4 font-semibold text-base">Marketing</div>
        </div>
      </div>
      <div className="mt-6 px-6 pb-12 bg-neutral-1">
        <Tabs activeKey={tab} items={items} onChange={handleTabChange} />
      </div>
    </div>
  );
}
