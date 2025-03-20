'use client';
import SalonSummaryItem from '../../../ui/SalonSummaryItem';
import SalonIcon from '../../../ui/SalonIcons';
import { formatMoney, formatNumber } from '@/utils/format';
import { IApiGetAccountInfoSummary } from '../services/getAccountInfoSummary';
interface IRightSalonInfoProps {
  data?: IApiGetAccountInfoSummary | null;
}

const RightSalonInfo = ({ data }: IRightSalonInfoProps) => {
  return (
    <div className='px-6 py-4 grid grid-cols-3 grid-rows-3 gap-2 bg-neutral-1 shadow-custom w-full'>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Coupon Profit' value={formatMoney(data?.couponProfit || 0)} icon={<SalonIcon.IcCoupon />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Total SMS Sent' value={formatNumber(data?.totalSmsSend || 0)} icon={<SalonIcon.IcSms fill='#2D79C4' />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Total Income' value={formatNumber(data?.totalIncomes || 0)} icon={<SalonIcon.IcTicket />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Total Income' value={formatMoney(data?.totalIncomes || 0)} icon={<SalonIcon.IcMoney />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Credit Card' value={formatMoney(data?.totalCreditCards || 0)} icon={<SalonIcon.IcCreditCard />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Cash' value={formatMoney(data?.totalCash || 0)} icon={<SalonIcon.IcCash />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Gift Card' value={formatMoney(data?.totalGiftCard || 0)} icon={<SalonIcon.IcGiftCard />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Loyalty' value={formatMoney(data?.totalLoyaltyRedeem || 0)} icon={<SalonIcon.IcLoyalty />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Others' value={formatMoney(data?.totalOther || 0)} icon={<SalonIcon.IcPayment />} />
      </div>
    </div>
  );
};

export default RightSalonInfo;
