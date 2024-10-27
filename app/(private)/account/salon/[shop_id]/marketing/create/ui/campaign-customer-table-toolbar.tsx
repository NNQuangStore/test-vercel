import Button from "@/components/Button";
import Input from "@/components/Input";
import RadioGroup from "@/components/RadioGroup";
import Radio from "@/components/RadioGroup/Radio";
import { Form, FormInstance, Spin, Upload } from "antd";
import { CustomerInfo } from "./campaign-customer-table";
import uuid from "@/utils/uuid";
import * as XLSX from 'xlsx';
import Select from "@/components/Select";
import { CUSTOMER_GROUP_TYPE, ICustomersByGroupParams, useGetCustomersByGroup } from "../../../customers/services/getCustomersByGroup";
import CurrencyInput from "@/components/Input/CurrencyInput";
import NumberInput from "@/components/Input/NumberInput";
import { useState } from "react";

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
};
const CampaignCustomerTableToolBar = ({ shopId, onChange = () => undefined, edit, formFilter }: Props) => {
  const [data, setData] = useState([]);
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
    try {
      const data = await fetchList.call(values);
      formFilter?.setFieldValue('totalResultCustomer', data?.total || 0);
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
              <Form layout="vertical" form={formFilter} initialValues={{ type: 'all' }} onFinish={onSearch}>
                <Select
                  className="mt-2"
                  name={['type']}
                  placeholder="Search to Customer Group"
                  optionFilterProp="label"
                  options={customerGroupOpts}
                  style={{ background: '#fff' }}
                />
                <div className="mt-2 bg-neutral-1 flex">
                  <div className="p-4 flex flex-col flex-1 gap-2 border-r-[1px] border-border-3">
                    <p className="m-0 text-text-6 font-semibold text-base">Amount</p>
                    <div className="flex gap-4">
                      <CurrencyInput className="flex-1" name={['fromAmount']} label="From ($)" />
                      <CurrencyInput className="flex-1" name={['toAmount']} label="To ($)" />
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1 gap-2 border-r-[1px] border-border-3">
                    <p className="m-0 text-text-6 font-semibold text-base">Point Amount</p>
                    <div className="flex gap-4">
                      <NumberInput className="flex-1" name={['fromPoint']} label="From (point)" />
                      <NumberInput className="flex-1" name={['toPoint']} label="To (point)" />
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1 gap-2">
                    <p className="m-0 text-text-6 font-semibold text-base">Number of customers to send campaign</p>
                    <div className="flex gap-4 relative">
                      <NumberInput disabled className="flex-1 pl-[80px]" name={['totalResultCustomer']} label="Number of customers" placeholder="0" />
                      <Button className="self-end absolute left-0" onClick={() => formFilter?.submit()}>Search</Button>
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
