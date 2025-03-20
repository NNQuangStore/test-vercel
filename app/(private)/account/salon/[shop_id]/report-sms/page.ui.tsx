'use client';
import SmsSummary from './ui/SmsSummary';
import { PageHeader } from '@/components/Header/page-header';
import { useSalonContext } from '../../services/useDetailContext';
import SmsHistoryTable from './ui/SmsHistoryTable';
import RightSmsHeader from './ui/RightSmsHeader';

export default function Page() {
  const context = useSalonContext();
  return (
    <div className='p-6 bg-primary-bg-0 h-full'>
      <PageHeader
        title={context.data?.companyName + ' Salon'}
        subtitle={'Report SMS'}
        className='flex pl-0 !pt-0 ml-0'
        rightConponent={<RightSmsHeader shopId={context.data?.apiKey || ''} />}
      />
      <div className='flex flex-col gap-4'>
        <SmsSummary />
        <SmsHistoryTable />
      </div>
    </div>
  );
}
