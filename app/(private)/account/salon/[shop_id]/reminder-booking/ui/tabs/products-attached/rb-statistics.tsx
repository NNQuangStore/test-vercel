import React from 'react'
import Image from 'next/image';
import click_icon from '@/assets/icons/reminder-booking/click.svg';
import share_icon from '@/assets/icons/reminder-booking/share.svg';
import transaction_icon from '@/assets/icons/reminder-booking/transaction.svg';
import cross_sale_icon from '@/assets/icons/reminder-booking/cross-sale.svg';
import { get } from 'lodash';

const StatisticItemType = {
  CLICK: 'CLICK',
  TRANSACTIONS: 'TRANSACTIONS',
  SHARE: 'SHARE',
  GROSS_SALES: 'GROSS_SALES',
};

const configs = {
  [StatisticItemType.CLICK]: {
    label: 'Total Clicks',
    icon: click_icon,
  },
  [StatisticItemType.TRANSACTIONS]: {
    label: 'Transactions',
    icon: transaction_icon,
  },
  [StatisticItemType.SHARE]: {
    label: 'Share',
    icon: share_icon,
  },
  [StatisticItemType.GROSS_SALES]: {
    label: 'Gross Sales',
    icon: cross_sale_icon,
  },
};
const RBStatistics = () => {
  return (
    <div className='flex h-[158px] justify-center items-center gap-2 bg-neutral-1 pb-4'>
      <StatisticItem type='CLICK' value='0' />
      <StatisticItem type='TRANSACTIONS' value='0' />
      <StatisticItem type='SHARE' value='0' />
      <StatisticItem type='GROSS_SALES' value='0' />
    </div>
  )
}

export default RBStatistics;
type StatisticItemProps = {
  type: keyof typeof StatisticItemType;
  value: string;
};
const StatisticItem = ({ type, value }: StatisticItemProps) => {
  const setting = get(configs, type);
  return (
    <div className="flex p-[16px_8px] items-center flex-1 self-stretch bg-white shadow-statistic-item">
      <div className="flex items-start gap-2 flex-1">
        <div className="flex w-[64px] h-[64px] p-3 justify-center items-center gap-[10px] rounded-[10px] bg-white">
          <Image src={setting.icon} alt={setting.label} style={{ width: 40, height: 40 }} />
        </div>
        <div className="flex flex-col items-start gap-4 flex-1">
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center justify-center gap-2.5">
              <p className="text-[18px] font-poppins font-medium leading-[22px] tracking-[-0.36px] text-text-4">
                {setting.label}
              </p>
            </div>
            <p className="self-stretch text-text-5 font-poppins text-[32px] not-italic font-semibold leading-[32px]">{value}</p>
          </div>
        </div>
      </div>
    </div>
  )
};
