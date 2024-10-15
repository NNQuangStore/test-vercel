import Table, { ITableAction } from '@/components/Table';
import React, { useMemo } from 'react'
import { IUITableAccountItem } from '../../account/ui/TableAccount';
import { ColumnsType } from 'antd/es/table';
import { IApiGetAllAgentParams, useGetAllAgent } from '../services/getAllAgent';
import { PaginationProps } from 'antd';
import { formatPhoneNumber } from '@/utils/format';
import moment from 'moment';
import UpdateAgent, { useUpdateAgentRef } from './UpdateAgent';
import useConfirmModal from '@/components/Modal/ConfirmModal/useConfirmModal';
import { setPageLoading } from '@/components/PageLoading';
import { useDeleteAgent } from '../services/deleteAgent';
import PriceSmsModal, { usePriceSmsModalRef } from '../../account/ui/PriceSmsModal';
export const TableTotal = (params: IApiGetAllAgentParams) => {
  const { data } = useGetAllAgent(params);
  return <>{data?.total || 0}</>;
};
export interface IUIAgentItem {
  id: number;
  index: number;
  name: string;
  email: string;
  phone: string;
  address: string;
}
interface Props extends IApiGetAllAgentParams {
  onChangePagination?: PaginationProps['onChange'];
}
const TableAgent = ({ onChangePagination = () => undefined, ...params }: Props) => {
  const updateRef = useUpdateAgentRef();
  const priceSMSRef = usePriceSmsModalRef();
  const [modalRef, modalContext] = useConfirmModal();
  const { data, isLoading } = useGetAllAgent(params);
  const deleteAgent = useDeleteAgent(params);
  const onEdit = (record: IUIAgentItem) => updateRef.current?.open(record.id);
  const onDelete = (record: IUIAgentItem) => modalRef.current?.openModal({
    title: 'Are you sure want to delete this agent?',
    subTitle: `Agent: ${record.email}`,
    okText: 'Yes',
    cancelText: 'No',
    onConfirm: async () => {
      setPageLoading(true);
      try {
        await deleteAgent.call(record.id);
      } catch (error) {
      } finally {
        setPageLoading(false);
      }
    },
  });
  // @ts-ignore
  const onSmsModal = (record: IUIAgentItem) => priceSMSRef.current?.open(record.id, { accountId: record.id, ownerName: record.name } as IUITableAccountItem);

  const agents = useMemo(() => {
    if (!data?.agents?.length) return [];
    const start = params.page * params.pageSize - params.pageSize;
    return data.agents.map((o, index) => ({
      index: start + index + 1,
      id: o.id,
      name: `${o.firstName} ${o.lastName}`,
      email: o.email,
      phone: o.phone ? formatPhoneNumber(o.phone?.replace('+1', '')) : '--',
      address: [o.address || '', o.city || '', o.state || '', o.zipCode || ''].filter(s => !!s).join(', '),
      createDate: o.createDate ? moment(o.createDate).format('MM-DD-YYYY') : '--',
    }))
  }, [data, params]);

  const actions: ITableAction<IUIAgentItem>[] = useMemo(
    () => [
      { type: 'edit', onClick: onEdit },
      { type: 'delete', onClick: onDelete },
      { type: 'sms', onClick: onSmsModal },
    ],
    []
  );
  const headers: ColumnsType<IUIAgentItem> = useMemo(
    () => [
      { title: 'Order', dataIndex: 'index' },
      { title: 'Name', dataIndex: 'name' },
      { title: 'Email', dataIndex: 'email' },
      { title: 'Phone', dataIndex: 'phone' },
      { title: 'Address', dataIndex: 'address' },
      { title: 'Create Date', dataIndex: 'createDate' },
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
        rowKey={(record: any) => record.id}
        loading={isLoading}
        actions={actions}
        data={agents}
        columns={headers}
        pagination={pagination}
      />
      <PriceSmsModal ref={priceSMSRef} params={params} />
      {modalContext}
      <UpdateAgent agents={data?.agents} ref={updateRef} params={params} />
    </>
  )
}

export default TableAgent;
