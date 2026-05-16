'use client';
// import { colorsSet } from '@/tailwind.config';
// import { Layout } from 'antd';
// import SubBarHeader from './ui/sub-bar-header';
// import SubBarSalonInfo from './ui/sub-bar-salon-info';
// import SubBarIncomeInfo from './ui/sub-bar-income-info';
// import Statistics, { mockupDataStatistic } from './ui/statistics';
// import EmployeeList from './ui/employee-list';
// import { formatPhoneNumber } from '@/utils/format';
import { useParams, useRouter } from 'next/navigation';
import useConfirmModal from '@/components/Modal/ConfirmModal/useConfirmModal';
import { useDeleteSalon } from '../../services/deleteSalonAccount';
import EditSalon, { useEditSalonDetailRef } from './ui/edit';
import { useSalonContext } from '../../services/useDetailContext';
import { setPageLoading } from '@/components/PageLoading';
import EmployeeTable from '../employees/ui/EmployeeTable';
import { PageHeader } from '@/components/Header/page-header';
import { useGetAccountInfoSummary } from './services/getAccountInfoSummary';
import RightHeader from './ui/RightHeader';
import { useState } from 'react';
import dayjs from 'dayjs';
import LeftSalonInfo from './ui/LeftSalonInfo';
import RightSalonInfo from './ui/RightSalonInfo';
import SettingCallerIdModal, { useSettingCallerIdModalRef } from './ui/SettingCallerIdModal';

export default function Page() {
  const { shop_id = '' } = useParams<{ shop_id: string }>();
  const { data, mutate } = useSalonContext();
  const router = useRouter();
  const modalEditRef = useEditSalonDetailRef();
  const modalSettingCallerIdRef = useSettingCallerIdModalRef();
  const [modalRef, modalContext] = useConfirmModal();
  const deleteSalon = useDeleteSalon();
  const [params, setParams] = useState({
    startDate: dayjs().startOf('month').format('MM-DD-YYYY'),
    endDate: dayjs().endOf('month').format('MM-DD-YYYY'),
  });
  const onBack = () => (data?.accountId ? router.push(`/account/${data?.accountId}`) : router.push('/account'));
  const onEditSalon = () => modalEditRef.current?.open(data?.apiKey || '', data);

  const onDeleteSalon = () =>
    modalRef.current?.openModal({
      title: 'Are you sure want to delete this salon?',
      subTitle: `Salon: ${data?.companyName}`,
      okText: 'Yes',
      cancelText: 'No',
      onConfirm: async () => {
        setPageLoading(true);
        try {
          await deleteSalon.call(data?.apiKey || '');
        } catch (error) {
        } finally {
          setPageLoading(false);
        }
      },
    });

  const onNavigateToSetting = () => {
    router.push(`/account/salon/${shop_id}/setting`);
  };

  const onCopyLink = (type: 'scheduler' | 'booking' | 'gift-card' | 'web-staff' | 'caller' | 'booking-v3') => {
    if (!data) return;
    let link = '';
    switch (type) {
      case 'scheduler':
        link = `https://schedule.ontiloo.com/${data.apiKey}`;
        break;
      case 'booking':
        link = `https://booking.ontiloo.com/v2/${data.apiKey}`;
        break;
      case 'web-staff':
        link = `https://staff.ontiloo.com`;
        break;
      case 'gift-card':
        link = `https://gift.ontiloo.com/store/${data.apiKey}`;
        break;
      case 'caller':
        link = `https://caller-id.ontiloo.com/${data.apiKey}`;
        break;
      case 'booking-v3':
        link = `https://booking.ontiloo.com/v3/${data.apiKey}`;
        break;
      default:
        break;
    }
    if (!link) return;
    navigator.clipboard.writeText(link);
    window.open(link, '_blank');
  };

  const dataSummary = useGetAccountInfoSummary(shop_id, params);
  const storeName = data?.companyName || '';

  const onSettingCallerId = async () => {
    await modalSettingCallerIdRef.current?.open(shop_id);
    // prepare for case update success
  };

  return (
    <div className='p-6 bg-primary-bg-0 h-full'>
      <PageHeader
        onBack={onBack}
        title={storeName} //
        subtitle={storeName + ' Salon Details'}
        className='flex pl-0 !pt-0 ml-0'
        rightConponent={<RightHeader setParams={setParams} />}
      />
      <div className='flex flex-col gap-4'>
        <div className='flex bg-neutral-1 shadow-custom'>
          <LeftSalonInfo data={data} onDelete={onDeleteSalon} onEdit={onEditSalon} onCopyLink={onCopyLink} onSettingCallerId={onSettingCallerId} />
          <RightSalonInfo data={dataSummary.data} />
        </div>
        <EmployeeTable shopId={shop_id} />
      </div>
      {modalContext}
      <EditSalon mutate={mutate} ref={modalEditRef} />
      <SettingCallerIdModal ref={modalSettingCallerIdRef} />
    </div>
  );
}
