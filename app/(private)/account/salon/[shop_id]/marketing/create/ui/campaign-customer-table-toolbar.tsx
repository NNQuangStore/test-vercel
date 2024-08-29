import Button from "@/components/Button";
import Input from "@/components/Input";
import RadioGroup from "@/components/RadioGroup";
import Radio from "@/components/RadioGroup/Radio";
import { Form, Upload } from "antd";
import { CustomerInfo } from "./campaign-customer-table";
import uuid from "@/utils/uuid";
import * as XLSX from 'xlsx';

export enum TYPE_HANDLER_CUSTOMER {
  ALL = 'ALL',
  UPLOAD = 'UPLOAD',
  CUSTOM = 'CUSTOM',
}
export const EXCEL_TEMPLATE_URL = 'https://bona-pos.s3.us-east-2.amazonaws.com/template6fab9062-c722-4576-8964-48b9498d0db8.xlsx';
type Props = {
  value?: CustomerInfo[];
  onChange?: (value: CustomerInfo[]) => void;
  edit?: boolean;
};
const CampaignCustomerTableToolBar = ({ onChange = () => undefined, edit }: Props) => {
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


  return (
    <div className="flex w-full flex-col">
      <div className="flex justify-between items-center">
        <span className="text-lg text-text-5">Group&rsquo;s Campaign</span>
        <Button type="button" outline secondary icon="download" onClick={onDownloadTemplate}>
          Template Customers
        </Button>
      </div>
      <Form.Item name={'typeGroup'} noStyle>
        <RadioGroup className="!flex !py-6 gap-8">
          <div >
            <Radio value={TYPE_HANDLER_CUSTOMER.ALL} label="All Customer" />
          </div>
          <div>
            <Radio value={TYPE_HANDLER_CUSTOMER.UPLOAD} label="Upload File" />
          </div>
          {!!edit && <div className="flex-1">
            <Radio value={TYPE_HANDLER_CUSTOMER.CUSTOM} label="Custom" />
          </div>}
        </RadioGroup>
      </Form.Item>
      <Form.Item shouldUpdate noStyle>
        {({ getFieldValue }) => {
          const typeGroup = getFieldValue('typeGroup');
          if (typeGroup === TYPE_HANDLER_CUSTOMER.ALL) return null;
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
