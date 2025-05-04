'use client';
import Table from '@/components/Table';
import { EMessageType, IHistorySmsItem } from '../services/getHistorySms';
import { PaginationProps } from 'antd';
import { Form } from 'antd';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useGetHistorySms } from '../services/getHistorySms';
import { startTransition, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import { ColumnsType } from 'antd/es/table';
import moment from 'moment';
import { formatPhoneNumber } from '@/utils/format';
import Select from '@/components/Select';

const options = [
  { value: '', label: 'All Type' },
  { value: EMessageType.SMS_MARKETING, label: 'Marketing' },
  { value: EMessageType.SMS_BOOKING, label: 'Booking' },
  { value: EMessageType.SMS_AUTO_BIRTHDAY, label: 'Auto Birthday' },
  { value: EMessageType.SMS_REVIEWS, label: 'Reviews' },
];

const statusOptions = [
  { value: '', label: 'All Status' },
  { value: 'success', label: 'Success' },
  { value: 'error', label: 'Fail' },
];

type FormValues = {
  keyword: string;
  messageType: EMessageType | '';
  status: string;
};

const SmsHistoryTable = () => {
  const { shop_id } = useParams();
  const [form] = Form.useForm();
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [formValues, setFormValues] = useState<FormValues>({
    keyword: '',
    messageType: '',
    status: '',
  });
  const { data, isLoading } = useGetHistorySms(shop_id as string, { page: pageIndex, pageSize: pageSize, ...formValues });
  const handleFinish = (values: FormValues) => {
    startTransition(() => {
      setPageIndex(1);
      setPageSize(10);
      setFormValues(values);
    });
  };

  const onChangePagination: PaginationProps['onChange'] = (page, size) => {
    startTransition(() => {
      setPageIndex(page);
      setPageSize(size);
    });
  };

  const pagination = useMemo(
    () => ({
      total: data?.total,
      onChange: onChangePagination,
    }),
    [data?.total, onChangePagination]
  );

  const columns: ColumnsType<IHistorySmsItem> = useMemo(
    () => [
      {
        title: 'SMS ID',
        dataIndex: 'id',
        width: 100,
      },
      {
        title: 'Send Time',
        dataIndex: 'sendTime',
        width: 150,
        // render: (value) => moment(value).format('MM/DD/YYYY HH:mm'),
      },
      {
        title: 'Customer Name',
        dataIndex: 'customerName',
        width: 200,
      },
      {
        title: 'Phone',
        dataIndex: 'phone',
        width: 150,
        // render: (value) => formatPhoneNumber(value),
      },
      {
        title: 'Content',
        dataIndex: 'content',
        width: 300,
      },
      {
        title: 'Type',
        dataIndex: 'messageType',
        width: 150,
        render: (value) => {
          const option = options.find((opt) => opt.value === value);
          return option?.label || 'Others';
        },
      },
      {
        title: 'SMS Count',
        dataIndex: 'smsCount',
        width: 100,
      },
      {
        title: 'Status',
        dataIndex: 'status',
        width: 100,
        render: (value) => {
          const option = statusOptions.find((opt) => opt.value === value);
          return option?.label || value;
        },
      },
    ],
    []
  );

  return (
    <div className='flex flex-col gap-4 py-6 px-4 border border-border-3 bg-neutral-1 '>
      <div className='text-2xl text-text-5 font-semibold'>Message History</div>
      <div className='flex flex-col gap-6'>
        <Form form={form} onFinish={handleFinish}>
          <div className='flex gap-4'>
            <div className='w-full'>
              <Form.Item name={'keyword'} noStyle>
                <Input placeholder='Business name, phone or email' suffixIcon='searchIcon' />
              </Form.Item>
            </div>
            <div className='w-full'>
              <Form.Item name={'messageType'} noStyle>
                <Select placeholder='All Type' options={options} className='w-full' />
              </Form.Item>
            </div>
            <div className='w-full'>
              <Form.Item name={'status'} noStyle>
                <Select placeholder='All Status' options={statusOptions} className='w-full' />
              </Form.Item>
            </div>
            <div className='min-w-36'>
              <Button type='submit' fullWidth secondary>
                Search
              </Button>
            </div>
          </div>
        </Form>

        <Table rowKey={(record) => record.id} loading={isLoading} data={data?.data ?? []} columns={columns} pagination={pagination} />
      </div>
    </div>
  );
};

export default SmsHistoryTable;
