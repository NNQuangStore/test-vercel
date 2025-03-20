'use client';

import { useParams } from 'next/navigation';
import SalonSummaryItem from '../../../ui/SalonSummaryItem';
import SalonIcon from '../../../ui/SalonIcons';
import { formatMoney, formatNumber } from '@/utils/format';
import { useGetSummaryCoupon } from '../services/getSummaryCoupon';

const CouponSummary = () => {
  const { shop_id = '' } = useParams();
  const { data } = useGetSummaryCoupon(shop_id as string);
  return (
    <div className='grid grid-cols-5 gap-2 h-[162px] p-4 rounded-lg border border-border-3 bg-neutral-4 shadow-custom'>
      <div className='col-span-1 row-span-2'>
        <SalonSummaryItem label='Total Coupon' value={formatNumber(data?.totalCoupon || 0)} icon={<SalonIcon.IcCoupon />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Coupon Used' value={formatNumber(data?.couponUsed || 0)} icon={<SalonIcon.IcCoupon fill='#2D79C4' />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Amount Used' value={formatMoney(data?.amountUsed || 0)} icon={<SalonIcon.IcMoney fill='#A63272' />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Total Bill' value={formatMoney(data?.totalBill || 0)} icon={<SalonIcon.IcTotalBill />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Profit' value={formatMoney(data?.profit || 0)} icon={<SalonIcon.IcDollar />} />
      </div>
    </div>
  );
};

export default CouponSummary;
