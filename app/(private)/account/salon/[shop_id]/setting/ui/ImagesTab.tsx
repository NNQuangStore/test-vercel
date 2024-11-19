'use client'
import { Tabs } from 'antd';
import React, { useMemo } from 'react';
import ImagesTableHandler, { useImagesTableHandlerRef } from './ImagesTableHandler';
import { useGetListStaff } from '../../employees/services/getListStaffs';
import { useParams } from 'next/navigation';


const ImagesTab: React.FC = () => {
  const publishTabRef = useImagesTableHandlerRef();
  const pendingTabRef = useImagesTableHandlerRef();
  const { shop_id = '' } = useParams<{ shop_id: string }>();
  const fetchStaff = useGetListStaff(shop_id, {});

  const onTabClick = (activeKey: string) => {
    if (activeKey === 'PUBLISH') return publishTabRef.current?.mutate();
    pendingTabRef.current?.mutate();
  }

  const items = useMemo(() => [
    {
      label: `Publish`,
      key: 'PUBLISH',
      className: 'bg-[#f6f7fc] py-2 !px-0',
      children: <ImagesTableHandler ref={publishTabRef} type='APPROVED' staffs={fetchStaff.data || []} />,
    },
    {
      label: `Not Approved`,
      key: 'PENDING',
      className: 'bg-[#f6f7fc] py-2 !px-0',
      children: <ImagesTableHandler ref={pendingTabRef} type='PENDING' staffs={fetchStaff.data || []} />,
    },
  ], [fetchStaff.data]);
  return (
    <Tabs
      tabPosition={'left'}
      items={items}
      onTabClick={onTabClick}
    />
  );
};

export default ImagesTab;