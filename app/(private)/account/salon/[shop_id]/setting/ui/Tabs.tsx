'use client'
import React from 'react';
import { PageHeader } from '@/components/Header/page-header';
import { useSalonContext } from '../../../services/useDetailContext';
import Tabs, { ItemCustomTabsProps } from '@/components/Tabs';
import { get } from 'lodash';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import ConfigsTab from './ConfigsTab';
import ImagesTab from './ImagesTab';
import PortalSetting from './PortalSetting';

export const TABS_TAB_KEY = {
  SALON_INFORMATION: 'SALON_INFORMATION',
  CONFIG: 'CONFIG',
  IMAGES: 'IMAGES',
  PORTAL_SETTING: 'PORTAL_SETTING'
};
const subTitle = {
  [TABS_TAB_KEY.SALON_INFORMATION]: "Salon Information",
  [TABS_TAB_KEY.CONFIG]: "Salon Configs",
  [TABS_TAB_KEY.IMAGES]: "Salon Images",
  [TABS_TAB_KEY.PORTAL_SETTING]: "Portal Setting",
}

const items: ItemCustomTabsProps[] = [
  {
    key: TABS_TAB_KEY.SALON_INFORMATION,
    label: "Salon Information",
    children: <p>information</p>,
    icon: "tabSms",
  },
  {
    key: TABS_TAB_KEY.CONFIG,
    label: "Salon Configs",
    children: <ConfigsTab />,
    icon: "tabSms",
  },
  {
    key: TABS_TAB_KEY.IMAGES,
    label: "Salon Images",
    children: <ImagesTab />,
    icon: "tabSms",
  },
   {
    key: TABS_TAB_KEY.PORTAL_SETTING,
    label: "Portal Setting",
    children: <PortalSetting />,
    icon: "tabSms",
  },
];

const SettingTabs: React.FC = () => {
  const context = useSalonContext();
  const searchParams = useSearchParams();
  const { shop_id = '' } = useParams();
  const tab = searchParams.get("tab") || TABS_TAB_KEY.IMAGES;
  const router = useRouter();
  const handleTabChange = (key: string) => router.push(`/account/salon/${shop_id}/setting?tab=${key}`);

  return (
    <div className="px-6 pt-4">
      <PageHeader
        title={context.data?.companyName + " Salon"}
        subtitle={"Marketing - " + get(subTitle, [tab], '')}
        className="flex pl-0 !pt-0 ml-0"
      />
      <div className="px-6 pb-12 bg-neutral-1">
        <Tabs activeKey={tab} items={items} onChange={handleTabChange} />
      </div>
    </div>
  )
};

export default SettingTabs;