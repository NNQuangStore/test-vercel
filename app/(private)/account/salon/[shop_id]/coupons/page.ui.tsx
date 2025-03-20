'use client';
import { PageHeader } from '@/components/Header/page-header';
import { useParams, useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { HeaderActionButtons } from './ui/header-actions-button';
import TableCoupons, { NextPageTableCoupons } from './ui/table-coupons';
import DeleteCouponModal from './ui/delete-coupon-modal';
import { PaginationProps } from 'antd';
import { useSalonContext } from '../../services/useDetailContext';
import CouponSummary from './ui/CouponSummary';

export default function Page() {
  const { shop_id = '' } = useParams();

  const salonContext = useSalonContext();

  const router = useRouter();
  const [selectedItemsId, setSelectedItemsId] = useState<React.Key[]>([]);
  const [isShowDeleteCouponModal, setIsShowDeleteCouponModal] = useState<boolean>(false);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [, startTransition] = useTransition();

  const handleDelete = () => {
    //TODO:
    setIsShowDeleteCouponModal(false);
  };
  const onChangePagination: PaginationProps['onChange'] = (page, size) => {
    startTransition(() => {
      setPage(page);
      setPageSize(size);
    });
  };

  const onBack = () => router.push(`/account/salon/${shop_id}`);

  return (
    <div>
      <PageHeader
        title={salonContext.data?.companyName + ' Salon'}
        subtitle='Coupons'
        onBack={onBack}
        rightConponent={
          <HeaderActionButtons
            onCopy={() => undefined}
            onCreate={() => router.push(`/account/salon/${shop_id}/coupons/create`)}
            onDelete={() => setIsShowDeleteCouponModal(true)}
            hasSelected={selectedItemsId.length > 0}
          />
        }
      />
      <div className='flex flex-col gap-4'>
        <div className='px-4'>
          <CouponSummary />
        </div>
        <TableCoupons page={page} pageSize={pageSize} salonDetail={salonContext.data} selectedItemsId={setSelectedItemsId} onChangePagination={onChangePagination} />
      </div>
      <NextPageTableCoupons shopId={salonContext.data?.id} page={page + 1} pageSize={pageSize} />
      <DeleteCouponModal visible={isShowDeleteCouponModal} onCancel={() => setIsShowDeleteCouponModal(false)} onDelete={handleDelete} />
    </div>
  );
}
