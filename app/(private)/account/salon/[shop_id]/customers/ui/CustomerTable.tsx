import React, { useMemo } from 'react'
import { IApiGetListCustomerParams, useGetListCustomer } from '../services/getListCustomers';
import { Form, PaginationProps } from 'antd';
import Input from '@/components/Input';
import Select from '@/components/Select';
import Button from '@/components/Button';
import Table, { ITableAction } from '@/components/Table';
import useConfirmModal from '@/components/Modal/ConfirmModal/useConfirmModal';
import { formatPhoneNumber } from '@/utils/format';
import dayjs from 'dayjs';
export const CustomerTableNextPage = ({ shopId = '', ...params }: IApiGetListCustomerParams & { shopId?: string; }) => {
  useGetListCustomer(shopId, params);
  return null;
}
interface Props extends IApiGetListCustomerParams {
  shopId?: string;
  onChangePagination?: PaginationProps['onChange'];
  setExtendParams?: (values: {
    endTime?: string;
    keyWord?: string;
    startTime?: string;
  }) => void;
};

const CustomerTable = ({ shopId = '', setExtendParams = () => undefined, onChangePagination, ...params }: Props) => {
  const [modalRef, modalContext] = useConfirmModal();
  const { data: response, isLoading } = useGetListCustomer(shopId, params);
  const [form] = Form.useForm();

  const customers = useMemo(() => response?.data?.map(o => ({
    name: o.name,
    phone: formatPhoneNumber(o.phone),
    email: o.email || '--',
    birthday: o.birthday ? dayjs(o.birthday).format('MM-DD-YYYY') : '--',
    group: o.customerType || '--',
    point: o.point,
    balance: o.balance,
    create_date: o.createDate ? dayjs(o.createDate).format('MM-DD-YYYY') : '--',
    visited: o.numVisit || 0,
    last_visited: o.lastDateVisit ? dayjs(o.lastDateVisit).format('MM-DD-YYYY') : '--'
  })), [response?.data]);

  const onSearchFilter = (data: any) => setExtendParams({
    keyWord: data.keyword,
  });;

  const handleClickRow = (record: any) => {
    console.log("record", record);
  };

  const onEdit = (record: any) => {
    // editcustomerRef.current?.open(record?.uuid);
  };

  const onDeleteCustomer = (o: any) => {
    modalRef.current?.openModal({
      title: "Are you sure want to delete this salon?",
      subTitle: `Salon: ${o.name}`,
      okText: "Yes",
      cancelText: "No",
      // onConfirm: () => deleteSalon.call(o.uuid),
    });
  };
  const actions: ITableAction<any>[] = useMemo(() => [
    { type: "edit", onClick: onEdit },
    { type: "delete", onClick: onDeleteCustomer },
  ], []);
  const columns = useMemo(() => [
    {
      title: "Customer Name", dataIndex: "name", className: "text-link",
    },
    { title: "Phone", dataIndex: "phone" },
    { title: "Email", dataIndex: "email" },
    { title: "DOB", dataIndex: "birthday" },
    { title: "Group", dataIndex: "group" },
    { title: "Point", dataIndex: "point" },
    { title: "Balance", dataIndex: "balance" },
    { title: "Create Date", dataIndex: "create_date" },
    { title: "Visited", dataIndex: "visited" },
    { title: "Last Visited", dataIndex: "last_visited" },
  ], []);
  const pagination = useMemo(() => ({
    total: response?.total, onChange: onChangePagination,
  }), [response?.total, onChangePagination]);


  return (
    <div className="mx-5 px-4 py-2 bg-neutral-1">
      <div className="flex flex-col gap-6">
        <div className="text-text-5 font-medium text-[24px]">
          Customers ({response?.total || '0'})
        </div>
        <Form form={form} onFinish={onSearchFilter}>
          <div className="flex gap-6">
            <div className="w-full">
              <Form.Item noStyle name="keyword">
                <Input
                  placeholder="Name / Last 4 digits phone number"
                  suffixIcon="searchIcon"
                />
              </Form.Item>
            </div>
            <div className="w-full">
              <Form.Item noStyle name="group">
                <Select placeholder="All Group" disabled />
              </Form.Item>
            </div>
            <div className="w-full">
              <Form.Item noStyle name="amount_spend">
                <Select placeholder="Amount Spent" disabled />
              </Form.Item>
            </div>
            <div className="w-full">
              <Form.Item noStyle name="point">
                <Select placeholder="Point" disabled />
              </Form.Item>
            </div>
            <div className="min-w-36">
              <Button fullWidth type="submit" secondary>
                Search
              </Button>
            </div>
          </div>
        </Form>

        <Table
          loading={isLoading}
          data={customers}
          onRow={(record: any) => {
            return {
              onClick: () => {
                handleClickRow(record);
              },
            };
          }}
          rowKey={(record) => record?.uuid}
          actions={actions}
          pagination={pagination}
          columns={columns}
        />
      </div>
      {modalContext}
    </div>
  )
}

export default CustomerTable;
