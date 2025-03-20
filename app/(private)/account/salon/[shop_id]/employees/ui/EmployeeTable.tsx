import Table from '@/components/Table';
import { ColumnsType } from 'antd/es/table';
import { IStaffItem, useGetListStaff } from '../services/getListStaffs';
import { useMemo, useState } from 'react';
import { formatPhoneNumber } from '@/utils/format';
import { Form } from 'antd';
import Input from '@/components/Input';
import Button from '@/components/Button';
import EditEmployee, { useEditEmployeeRef } from './EditEmployee';
import useConfirmModal from '@/components/Modal/ConfirmModal/useConfirmModal';
import { setPageLoading } from '@/components/PageLoading';
import { useDeleteStaff } from '../services/deleteStaff';
import ScheduleEmployee, { useScheduleEmployeeRef } from './ScheduleEmployee';
type Props = {
  shopId?: string;
};
interface IUIEmployeeItem {
  id: string | number;
  key: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  dob: string;
  pinCode: string;
  salary: number;
  position: string;
  createDate: string;
}
const mapping = (o: IStaffItem) =>
  ({
    id: o.id,
    key: o.id?.toString() || '',
    firstName: o.firstName,
    lastName: o.lastName,
    phone: formatPhoneNumber(o.phone),
    email: o.email,
    pinCode: o.pin?.toString() || '--',
    salary: 0,
    position: o.positionName,
    createDate: '--',
  } as IUIEmployeeItem);

const optionSelect = [
  { value: 'ALL', label: 'All Position' },
  { value: 'ADMIN', label: 'Admin' },
];

const EmployeeTable = ({ shopId = '' }: Props) => {
  const [modalRef, modalContext] = useConfirmModal();
  const detailRef = useEditEmployeeRef();
  const scheduleRef = useScheduleEmployeeRef();
  const [form] = Form.useForm();
  const [keyword, setKeyword] = useState<string | null>(null);
  const staffRes = useGetListStaff(shopId, { page: 1, pageSize: 200, keyword });
  const employees = useMemo(() => staffRes.data?.map(mapping) || [], [staffRes.data]);
  const deleteStaff = useDeleteStaff(shopId);

  const columns: ColumnsType<IUIEmployeeItem> = [
    {
      title: 'First Name',
      dataIndex: 'firstName',
      key: 'firstName',
      width: 200,
      className: 'text-link',
      render: (value, record) => (
        <button onClick={() => detailRef.current?.open(record.id)} className='text-link hover:underline' type='button'>
          {value}
        </button>
      ),
    },
    {
      title: 'Last Name',
      dataIndex: 'lastName',
      key: 'lastName',
      width: 200,
    },
    { title: 'Phone', dataIndex: 'phone', key: 'phone', width: 200 },
    { title: 'Email', dataIndex: 'email', key: 'email', width: 200 },
    { title: 'DOB', dataIndex: 'dob', key: 'dob', width: 200 },
    {
      title: 'PIN Code',
      dataIndex: 'pinCode',
      key: 'pinCode',
    },
    {
      title: 'Position',
      dataIndex: 'position',
      key: 'position',
    },
    {
      title: 'Create Date',
      dataIndex: 'createDate',
      key: 'createDate',
    },
  ];

  const onSearch = (values: { keyword: string; phone: string; status: string }) => setKeyword(values.keyword || null);
  const onEdit = (record: IUIEmployeeItem) => detailRef.current?.open(record.id);
  // const onSchedule = (record: IUIEmployeeItem) => scheduleRef.current?.open(record.id);
  const onDelete = (record: IUIEmployeeItem) =>
    modalRef.current?.openModal({
      title: 'Are you sure want to delete this staff?',
      subTitle: `Staff: ${record.firstName}`,
      okText: 'Yes',
      cancelText: 'No',
      onConfirm: async () => {
        setPageLoading(true);
        try {
          await deleteStaff.call(record.id);
        } catch (error) {
        } finally {
          setPageLoading(false);
        }
      },
    });

  return (
    <div className='flex flex-col gap-4'>
      <Form form={form} onFinish={onSearch}>
        <>
          <div className='flex gap-6'>
            <div className='w-full'>
              <Form.Item name={'keyword'} noStyle>
                <Input placeholder='Employee Name' suffixIcon='searchIcon' onChange={(text) => !text && setKeyword('')} />
              </Form.Item>
              {/* <Form.Item name={'phone'} noStyle>
                <Input placeholder='Last 4 digits phone number' suffixIcon='searchIcon' onChange={(text) => !text && setKeyword('')} />
              </Form.Item>
              <Form.Item name={'status'} noStyle>
                <Select options={optionSelect} />
              </Form.Item> */}
            </div>
            <div className='min-w-36'>
              <Button type='submit' fullWidth secondary>
                Search
              </Button>
            </div>
          </div>
        </>
      </Form>
      <Table
        loading={staffRes.isLoading}
        columns={columns}
        data={employees}
        actions={[
          { type: 'edit', onClick: onEdit },
          { type: 'delete', onClick: onDelete },
          // { type: 'calendar', onClick: onSchedule },
        ]}
      />
      <EditEmployee shopId={shopId} ref={detailRef} />
      <ScheduleEmployee shopId={shopId} ref={scheduleRef} />
      {modalContext}
    </div>
  );
};

export default EmployeeTable;
