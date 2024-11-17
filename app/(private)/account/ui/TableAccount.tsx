'use client';
import Switch from '@/components/Switch';
import Table, { ITableAction } from '@/components/Table';
import React, { memo, useMemo } from 'react';
import PriceSmsModal, { usePriceSmsModalRef } from './PriceSmsModal';
import useConfirmModal from '@/components/Modal/ConfirmModal/useConfirmModal';
import { IApiGetAllAccountParams, useGetAllAccount } from '../services/getAllAccount';
import moment from 'moment';
import { ColumnsType } from 'antd/es/table';
import { formatPhoneNumber } from '@/utils/format';
import { PaginationProps } from 'antd';
import { useDeleteAccount } from '../services/deleteAccount';
import { useLockAccount } from '../services/lockAccount';
import { useResetPasswordAccount } from '../services/resetPasswordAccount';
import UpdateAccount, { useUpdateAccountRef } from './UpdateAccount';
import { useRouter } from 'next/navigation';
import { setPageLoading } from '@/components/PageLoading';
import { useGetAccountSalonsByAccountId } from '../salon/services/getAccountSalonsTrigger';
import ExtendSMSModal, { useExtendSMSModalRef } from './ExtendSmsModal';

export const TableSoftFetchPaging = (params: IApiGetAllAccountParams) => {
  useGetAllAccount(params);
  return null;
};
export const TableTotal = (params: IApiGetAllAccountParams) => {
  const { data } = useGetAllAccount(params);
  return <>{data?.total || 0}</>;
};

interface Props extends IApiGetAllAccountParams {
  onChangePagination?: PaginationProps['onChange'];
}

export interface IUITableAccountItem {
  id: number;
  index: number;
  email: string;
  ownerName: string;
  phone: string;
  registerDate: string;
  status: string;
  businessName: string;
  salonQuantity: string;
}
const TableAccount = ({ onChangePagination = () => undefined, ...params }: Props) => {
  const updateRef = useUpdateAccountRef();
  const priceSMSRef = usePriceSmsModalRef();
  const extendSMSRef = useExtendSMSModalRef();
  const { data, isLoading } = useGetAllAccount(params);
  const deleteAccount = useDeleteAccount(params);
  const resetPassword = useResetPasswordAccount();
  const lockAccount = useLockAccount(params);
  const router = useRouter();
  const getAccountSalons = useGetAccountSalonsByAccountId();

  const onViewDetail = async (record: IUITableAccountItem) => {
    setPageLoading(true);
    try {
      const salons = await getAccountSalons.call(record.id?.toString());
      const length = salons.length || 0;
      if (length === 1) {
        router.push(`/account/salon/${salons[0].apiKey}`);
      } else {
        router.push(`account/${record.id}`);
      }
    } catch (error) { } finally {
      setPageLoading(false);
    }
  };

  const accounts: IUITableAccountItem[] = useMemo(() => {
    if (!data?.accounts?.length) return [];
    const start = params.page * params.pageSize - params.pageSize;
    return data?.accounts.map((o, index) => ({
      index: start + index + 1,
      id: o.id,
      email: o.email,
      businessName: o.businessName,
      ownerName: o.firstName + ' ' + o.lastName,
      phone: o.phone ? formatPhoneNumber(o.phone?.replace('+1', '')) : '--',
      registerDate: moment(o.registerDate).format('MM-DD-YYYY'),
      status: o.status === 1 ? 'active' : '--',
    } as IUITableAccountItem)
    );
  }, [data, params]);

  const [modalRef, modalContext] = useConfirmModal();

  const onLock = (record: IUITableAccountItem) => {
    modalRef.current?.openModal({
      title: 'Are you sure want to lock this account?',
      subTitle: `Account: ${record.email}`,
      okText: 'Lock',
      cancelText: 'Cancel',
      onConfirm: async () => {
        setPageLoading(true);
        try {
          await lockAccount.call(record.id);
        } catch (error) {
        } finally {
          setPageLoading(false);
        }
      },
    });
  };
  const onDelete = (record: IUITableAccountItem) => {
    modalRef.current?.openModal({
      title: 'Are you sure want to delete this account?',
      subTitle: `Account: ${record.email}`,
      okText: 'Yes',
      cancelText: 'No',
      onConfirm: async () => {
        setPageLoading(true);
        try {
          await deleteAccount.call(record.id);
        } catch (error) {
        } finally {
          setPageLoading(false);
        }
      },
    });
  };
  const onResetPassword = (record: IUITableAccountItem) => {
    modalRef.current?.openModal({
      title: 'Are you sure want to reset password this account?',
      subTitle: `Account: ${record.email}`,
      okText: 'Yes',
      cancelText: 'No',
      onConfirm: async () => {
        setPageLoading(true);
        try {
          await resetPassword.call(record.id);
        } catch (error) {
        } finally {
          setPageLoading(false);
        }
      },
    });
  };

  const onSmsModal = (record: IUITableAccountItem) => priceSMSRef.current?.open(record.id, record);
  const onExtendSmsModal = (record: IUITableAccountItem) => extendSMSRef.current?.open(record.id, record);
  const onEdit = (record: IUITableAccountItem) => updateRef.current?.open(record.id);

  const headers: ColumnsType<IUITableAccountItem> = useMemo(
    () => [
      { title: 'Order', dataIndex: 'index' },
      { title: 'Business Name (DBA)', dataIndex: 'businessName' }, // New column
      { title: 'Owner Name', dataIndex: 'ownerName' },
      {
        title: 'Owner Email',
        dataIndex: 'email',
        className: 'text-link',
        render: (value, record) => (
          <button onClick={() => onViewDetail(record)} className="text-link hover:underline" type="button">
            {value}
          </button>
        ),
      },
      { title: 'Owner Phone', dataIndex: 'phone' },
      { title: 'Register Date', dataIndex: 'registerDate' },
      { title: 'Salon Quantity', dataIndex: 'salonQuantity' }, // New column
      {
        title: 'Status',
        dataIndex: 'status',
        render(value, record) {
          return <Switch value={value === 'active'} labelOn="Active" labelOff="Pending" onClick={() => onLock(record)} />;
        },
      },
    ],
    []
  );

  const actions: ITableAction<IUITableAccountItem>[] = useMemo(
    () => [
      { type: 'edit', onClick: onEdit },
      { type: 'delete', onClick: onDelete },
      { type: 'pinCode', onClick: onResetPassword },
      { type: 'sms', onClick: onSmsModal },
      { type: 'extendSms', onClick: onExtendSmsModal },
    ],
    []
  );

  const pagination = useMemo(
    () => ({
      total: data?.total,
      onChange: onChangePagination,
    }),
    [data?.total, onChangePagination]
  );

  return (
    <>
      <Table
        rowKey={(record: any) => record.shopName}
        loading={deleteAccount.pending || lockAccount.pending || resetPassword.pending || isLoading}
        actions={actions}
        data={accounts}
        columns={headers}
        pagination={pagination}
      />
      <PriceSmsModal ref={priceSMSRef} params={params} />
      <ExtendSMSModal ref={extendSMSRef} params={params} />
      {modalContext}
      <UpdateAccount accounts={data?.accounts} ref={updateRef} params={params} />
    </>
  );
};

export default memo(TableAccount);
