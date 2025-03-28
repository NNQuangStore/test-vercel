import Button from '@/components/Button';
import Input from '@/components/Input';
import RadioGroup from '@/components/RadioGroup';
import Radio from '@/components/RadioGroup/Radio';
import { Form, FormInstance, Upload } from 'antd';
import { CustomerInfo } from './campaign-customer-table';
import uuid from '@/utils/uuid';
import * as XLSX from 'xlsx';
import { formatPhoneNumber } from '@/utils/format';
import { useRef } from 'react';
import FilterModal, { FilterModalRef } from './FilterModal';
import SelectTagsInput from './SelectTagsInput';
import { ICustomersByGroupV2Params, useGetCustomersByGroupV2 } from '../../../customers/services/getCustomersByGroupV2';
import { CAMPAIGN_GROUP_TYPE } from '../../services/customerFilterConstant';
import NumberInput from '@/components/Input/NumberInput';
import SelectCustomersManual from './SelectCustomersManual';

export enum TYPE_HANDLER_CUSTOMER {
  ALL = 'ALL',
  UPLOAD = 'UPLOAD',
  MANUAL = 'MANUAL',
  CUSTOM = 'CUSTOM',
}

export interface IFormFilter {
  filterCustomerGroup: string[];
  typeGroup: string;
  filterRadioGroup: string;
  notVisitedTimePeriod: string;
  visitedWithinTimePeriod: string;
  reviewStars: string[];
  visitCount: string[];
  avgSpend: string[];
  rewardStatus: string[];
  birthdayMonth: string;
  totalSend: number;
}
export const EXCEL_TEMPLATE_URL = 'https://bona-pos.s3.us-east-2.amazonaws.com/template6fab9062-c722-4576-8964-48b9498d0db8.xlsx';
type Props = {
  value?: CustomerInfo[];
  onChange?: (value: CustomerInfo[]) => void;
  edit?: boolean;
  formFilter?: FormInstance<any>;
  shopId?: string;
};
const CampaignCustomerTableToolBar = ({ value, shopId, onChange = () => undefined, edit, formFilter }: Props) => {
  const fetchList = useGetCustomersByGroupV2(shopId);
  const modalFilter = useRef<FilterModalRef>(null);
  const onDownloadTemplate = () => {
    window?.open(EXCEL_TEMPLATE_URL, '_blank')?.focus();
  };

  const onBeforeUpload = (file: File) => {
    onChange([]);
    const reader = new FileReader();
    reader.onload = (e: ProgressEvent<FileReader>): void => {
      const data = e.target?.result;
      if (data) {
        const workbook = XLSX.read(data as string, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const excelData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { header: 1 });
        const newLstCustomer = excelData
          .slice(1)
          .filter((row: any) => !!row[0])
          .map((row: any, i) => {
            return {
              key: uuid(),
              name: row[0], // Assuming the name is in the second column (index 1)
              phone: row[1], // Assuming the phone is in the third column (index 2)
              email: row[2] == '' ? '--' : row[2], // Assuming the point is in the fifth column (index 4)
              point: 0,
            };
          });
        onChange(newLstCustomer);
      }
    };
    reader.readAsBinaryString(file);
    return false;
  };

  const onSearch = async (values: IFormFilter) => {
    try {
      const getGroupType = (filterValue: string) => {
        if (filterValue === CAMPAIGN_GROUP_TYPE.ALL_CUSTOMER) return filterValue;
        const groupType = Object.values(CAMPAIGN_GROUP_TYPE).find((type) => filterValue.startsWith(`${type}_`));
        return groupType || CAMPAIGN_GROUP_TYPE.ALL_CUSTOMER;
      };
      const groupType = getGroupType(values?.filterCustomerGroup?.[0] || 'ALL_CUSTOMER');

      const getValues = (filterValue: string) => {
        if (filterValue === CAMPAIGN_GROUP_TYPE.ALL_CUSTOMER) return '';
        const groupType = Object.values(CAMPAIGN_GROUP_TYPE).find((type) => filterValue.startsWith(`${type}_`));
        if (!groupType) return '';
        return filterValue.replace(`${groupType}_`, '');
      };
      const valuesFilter = values.filterCustomerGroup.map((item) => getValues(item));

      const _body: ICustomersByGroupV2Params = {
        groupType: groupType,
        totalSend: values.totalSend || 0,
        ...(groupType === CAMPAIGN_GROUP_TYPE.AVG_VISIT && { avgGroup: valuesFilter }),
        ...(groupType === CAMPAIGN_GROUP_TYPE.BIRTHDAY_MONTH && { birthdayGroup: valuesFilter }),
        ...(groupType === CAMPAIGN_GROUP_TYPE.REWARD_GROUP && { rewardGroup: valuesFilter }),
        ...(groupType === CAMPAIGN_GROUP_TYPE.REVIEW_GROUP && { starType: valuesFilter }),
        ...(groupType === CAMPAIGN_GROUP_TYPE.NUMBER_OF_VISIT && { visitType: valuesFilter }),
        ...(groupType === CAMPAIGN_GROUP_TYPE.HAVE_NOT_VISITED_IN && { totalDays: parseInt(valuesFilter?.[0]) || 0 }),
        ...(groupType === CAMPAIGN_GROUP_TYPE.VISITED_WITHIN && { totalDays: parseInt(valuesFilter?.[0]) || 0 }),
      };
      const data = await fetchList.call(_body);
      onChange(
        data.map((o) => ({
          key: o.customerId?.toString(),
          name: o.customerName,
          phone: formatPhoneNumber(o.customerPhone),
          email: o.email,
          point: o.point || 0,
          dob: o.dob,
          lastTimeVisit: o.lastTimeVisit,
          spent: o.amountSpend || 0,
        }))
      );
    } catch (error) {
      console.error('Error fetching customers:', error);
    }
  };

  const showModalFilter = () => {
    const data = formFilter?.getFieldsValue();
    modalFilter.current?.open(data?.filterCustomerGroup);
  };
  const onChangeTypeGroup = () => {
    onChange?.([]);
    formFilter?.resetFields();
  };
  return (
    <div className='flex w-full flex-col'>
      <div className='flex justify-between items-center'>
        <span className='text-lg text-text-5'>Group&rsquo;s Campaign</span>
        <Button type='button' outline secondary icon='download' onClick={onDownloadTemplate}>
          Template Customers
        </Button>
      </div>
      <div className='bg-neutral-3 mt-2 p-4'>
        <Form.Item name={'typeGroup'} noStyle>
          <RadioGroup className='!flex gap-8' onChange={onChangeTypeGroup}>
            <div>
              <Radio value={TYPE_HANDLER_CUSTOMER.ALL} label="All Group's Campaign" />
            </div>
            <div>
              <Radio value={TYPE_HANDLER_CUSTOMER.UPLOAD} label='Upload File' />
            </div>
            <div>
              <Radio value={TYPE_HANDLER_CUSTOMER.MANUAL} label='Manual' />
            </div>
            {!!edit && (
              <div className='flex-1'>
                <Radio value={TYPE_HANDLER_CUSTOMER.CUSTOM} label='Custom' />
              </div>
            )}
          </RadioGroup>
        </Form.Item>
      </div>
      <Form.Item shouldUpdate noStyle>
        {({ getFieldValue }) => {
          const typeGroup = getFieldValue('typeGroup');
          if (typeGroup === TYPE_HANDLER_CUSTOMER.ALL)
            return (
              <Form layout='vertical' form={formFilter} initialValues={{ type: 'all', page: 1 }} onFinish={onSearch}>
                <div className='flex gap-1'>
                  <Button secondary onClick={showModalFilter} icon='filterIcon' className='border-r-0'>
                    Filter
                  </Button>
                  <div className='w-[50%]'>
                    <Form.Item name={'filterCustomerGroup'} noStyle>
                      <SelectTagsInput />
                    </Form.Item>
                  </div>
                  <div className='w-[50%]'>
                    <Form.Item name={'totalSend'} rules={[{ required: true, message: 'Please enter customer phone/name' }]}>
                      <NumberInput placeholder='Number of Customers' />
                    </Form.Item>
                  </div>
                  <Button onClick={() => formFilter?.submit()} primary>
                    Search
                  </Button>
                </div>
              </Form>
            );
          if (typeGroup === TYPE_HANDLER_CUSTOMER.UPLOAD)
            return (
              <Upload showUploadList={false} maxCount={1} beforeUpload={onBeforeUpload} className='w-full [&>.ant-upload]:w-full'>
                <Button icon='export' fullWidth className='w-full'>
                  Upload file
                </Button>
              </Upload>
            );
          if (typeGroup === TYPE_HANDLER_CUSTOMER.CUSTOM) return <Input suffixIcon='searchIcon' placeholder='Customer phone/name' />;
          return <SelectCustomersManual shopId={shopId} onSubmit={onChange} value={value} />;
        }}
      </Form.Item>
      <FilterModal formFilter={formFilter} ref={modalFilter} />
    </div>
  );
};

export default CampaignCustomerTableToolBar;
