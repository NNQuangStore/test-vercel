import Button from "@/components/Button";
import Input from "@/components/Input";
import RadioGroup from "@/components/RadioGroup";
import Radio from "@/components/RadioGroup/Radio";
import { Form, FormInstance, Spin, Upload } from "antd";
import { CustomerInfo } from "./campaign-customer-table";
import uuid from "@/utils/uuid";
import * as XLSX from 'xlsx';
import Select from "@/components/Select";
import { CUSTOMER_GROUP_TYPE, ICustomerByGroupResItem, ICustomersByGroupParams, useGetCustomersByGroup } from "../../../customers/services/getCustomersByGroup";
import NumberInput from "@/components/Input/NumberInput";
import CampaignCustomerFilter from "./campaign-customer-filter";
import moment from "moment";
import { set } from "lodash";
import { formatPhoneNumber } from "@/utils/format";

export enum TYPE_HANDLER_CUSTOMER {
  ALL = 'ALL',
  UPLOAD = 'UPLOAD',
  CUSTOM = 'CUSTOM',
}

const customerGroupOpts = [
  { value: 'all', label: 'All Group' },
  { value: CUSTOMER_GROUP_TYPE.AT_RISK, label: 'At Risk Group' },
  { value: CUSTOMER_GROUP_TYPE.BIRTHDAY, label: 'Birthday Group' },
  { value: CUSTOMER_GROUP_TYPE.LOYALTY, label: 'Loyalty Group' },
  { value: CUSTOMER_GROUP_TYPE.RETURN, label: 'Return Group' },
];

export const EXCEL_TEMPLATE_URL = 'https://bona-pos.s3.us-east-2.amazonaws.com/template6fab9062-c722-4576-8964-48b9498d0db8.xlsx';
type Props = {
  value?: CustomerInfo[];
  onChange?: (value: CustomerInfo[]) => void;
  edit?: boolean;
  formFilter?: FormInstance<any>;
  shopId?: string;
  form?: FormInstance<any>;
};
const CampaignCustomerTableToolBar = ({ shopId, onChange = () => undefined, edit, formFilter, form }: Props) => {
  const fetchList = useGetCustomersByGroup(shopId);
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
        const newLstCustomer = excelData.slice(1).filter((row: any) => !!row[0]).map((row: any, i) => {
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

  const onSearch = async (values: ICustomersByGroupParams) => {
    const _body = { ...values };
    const max = _body.toDate;
    const min = _body.fromDate;
    if (max) {
      set(_body, 'fromDate', moment().subtract(max, 'week').format('YYYY-MM-DD'));
    }
    if (min) {
      set(_body, 'toDate', moment().subtract(min, 'week').format('YYYY-MM-DD'));
    }

    if (!_body.size) {
      delete _body.size;
      delete _body.page;
    }
    if (_body.type === 'all') {
      delete _body.type;
    }

    try {
      const data = await fetchList.call(_body);
      const customers = (data?.customers as ICustomerByGroupResItem[]) || [];
      onChange(customers.map(o => ({
        key: o.customerId?.toString(),
        name: o.customerName,
        phone: formatPhoneNumber(o.customerPhone),
        email: '',
        point: o.point || 0,
      })));
    } catch (error) { }
  }


  return (
    <div className="flex w-full flex-col">
      <div className="flex justify-between items-center">
        <span className="text-lg text-text-5">Group&rsquo;s Campaign</span>
        <Button type="button" outline secondary icon="download" onClick={onDownloadTemplate}>
          Template Customers
        </Button>
      </div>
      <div className="bg-neutral-3 mt-2 p-4">
        <Form.Item name={'typeGroup'} noStyle>
          <RadioGroup className="!flex gap-8">
            <div >
              <Radio value={TYPE_HANDLER_CUSTOMER.ALL} label="All Group’s Campaign" />
            </div>
            <div>
              <Radio value={TYPE_HANDLER_CUSTOMER.UPLOAD} label="Upload File" />
            </div>
            {!!edit && <div className="flex-1">
              <Radio value={TYPE_HANDLER_CUSTOMER.CUSTOM} label="Custom" />
            </div>}
          </RadioGroup>
        </Form.Item>
      </div>
      <Form.Item shouldUpdate noStyle>
        {({ getFieldValue }) => {
          const typeGroup = getFieldValue('typeGroup');
          if (typeGroup === TYPE_HANDLER_CUSTOMER.ALL) return <>
            <Spin spinning={fetchList.pending}>
              <Form layout="vertical" form={formFilter} initialValues={{ type: 'all', page: 1 }} onFinish={onSearch}>
                <Form.Item noStyle name={'page'}><input hidden /></Form.Item>
                <Select
                  className="mt-2"
                  name={['type']}
                  placeholder="Search to Customer Group"
                  optionFilterProp="label"
                  options={customerGroupOpts}
                  style={{ background: '#fff' }}
                />
                <div className="mt-2 bg-neutral-1 flex">
                  <Form.Item noStyle name={'type'}>
                    <CampaignCustomerFilter />
                  </Form.Item>
                  <div className="p-4 flex flex-col flex-1 gap-2">
                    <p className="m-0 text-text-6 font-semibold text-base">Number of customers to send campaign</p>
                    <div className="flex gap-4 relative">
                      <NumberInput className="flex-1" name={['size']} label="Number of customers" placeholder="0" />
                      <Button className="self-end" onClick={() => formFilter?.submit()}>Search</Button>
                    </div>
                  </div>
                </div>
              </Form>
            </Spin>
          </>;
          if (typeGroup === TYPE_HANDLER_CUSTOMER.UPLOAD)
            return (
              <Upload showUploadList={false} maxCount={1} beforeUpload={onBeforeUpload} className="w-full [&>.ant-upload]:w-full" >
                <Button icon="export" fullWidth className="w-full">
                  Upload file
                </Button>
              </Upload>
            )
          if (typeGroup === TYPE_HANDLER_CUSTOMER.CUSTOM) return (
            <Input suffixIcon="searchIcon" placeholder="Customer phone/name" />
          )
          return null;
        }}
      </Form.Item>
    </div>
  );
};

export default CampaignCustomerTableToolBar;
