import React from 'react';
import SalonSummaryItem from '../../../ui/SalonSummaryItem';
import SalonIcon from '../../../ui/SalonIcons';
import { useGetSummarySms } from '../services/getSummarySms';
import { useParams } from 'next/navigation';
import { formatMoney, formatNumber } from '@/utils/format';

const SmsSummary = () => {
  const { shop_id = '' } = useParams();
  const { data } = useGetSummarySms(shop_id as string);
  return (
    <div className='grid grid-cols-4 grid-rows-2 gap-2 h-[300px] p-4 rounded-lg border border-border-3 bg-neutral-4 shadow-custom'>
      <div className='col-span-1 row-span-2'>
        <SalonSummaryItem label='Total SMS' value={formatNumber(data?.totalSms || 0)} icon={<SalonIcon.IcSms />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='Cost' value={formatMoney(data?.cost || 0)} icon={<SalonIcon.IcPayment />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='SMS Appointment' value={formatNumber(data?.totalSmsAppointment || 0)} icon={<SalonIcon.IcCalendar />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='SMS Marketing' value={formatMoney(data?.totalSmsMarketing || 0)} icon={<SalonIcon.IcPayment fill='#C45500' />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='SMS Auto Birthday' value={formatMoney(data?.totalSmsAutoBirthday || 0)} icon={<SalonIcon.IcBirthday />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='SMS Review' value={formatMoney(data?.totalSmsReview || 0)} icon={<SalonIcon.IcReview />} />
      </div>
      <div className='col-span-1 row-span-1'>
        <SalonSummaryItem label='SMS Others' value={formatMoney(data?.smsOthers || 0)} icon={<SalonIcon.IcThreeDots />} />
      </div>
    </div>
  );
};

export default SmsSummary;
