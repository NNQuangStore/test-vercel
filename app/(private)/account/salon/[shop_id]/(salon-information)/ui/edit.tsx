import Button from "@/components/Button";
import Input from "@/components/Input";
import PhoneInput from "@/components/Input/PhoneInput";
import Modal from "@/components/Modal";
import Select from "@/components/Select";
import Switch from "@/components/Switch";
import { timezoneOptions } from "@/utils/timezone";
import { CopyOutlined } from "@ant-design/icons";
import { Button as Btn, Col, Form, Row, Spin } from "antd";
import { flatten } from "lodash";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { ISalonDetailResData, useGetSalonDetail } from "../../../services/getSalonDetail";
import { IApiUpdateSalonDetail, useUpdateSalonAccount } from "../../../services/updateSalonAccount";

interface IFormValues {
  companyName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  timeZone: string;
  scheduleBook: boolean;
  adminMobileWeb: boolean;
  customerBook: boolean;
  giftCardOnline: boolean;
}

type Ref = {
  open: (shopId: string, salonDetail?: ISalonDetailResData | null | undefined) => void;
  close: () => void;
};
type Props = {
  mutateKey?: string;
  mutate?: () => void;
};
export const useEditSalonDetailRef = () => useRef<Ref>(null);
const EditSalon = forwardRef<Ref, Props>(({ mutate }, ref) => {
  const [shopId, setShopId] = useState<string | null>(null);
  const editHooks = useUpdateSalonAccount();
  const [form] = Form.useForm();

  const { isLoading, data: salonDetail, isValidating } = useGetSalonDetail(shopId || '', form);

  const handleClose = () => setShopId(null);

  const handleFinish = async (values: IFormValues) => {
    if (!salonDetail) return;
    const data: IApiUpdateSalonDetail = {
      accountId: salonDetail.accountId,
      shopId: salonDetail.id,
      address: values.address,
      city: values.city,
      email: values.email,
      phone: values.phone.replace(/[^0-9]/g, ''),
      state: values.state,
      timeZone: values.timeZone,
      zip: values.zipCode,
      companyName: values.companyName,
    };
    try {
      await editHooks.call(data);
      if (mutate) mutate();
      handleClose();
    } catch (error) {
    }
  };

  useImperativeHandle(ref, () => ({
    open: (_shopId, salonDetail) => {
      form.resetFields();
      setShopId(_shopId);
      if (salonDetail) {
        const { companyName, email, phone, address, city, state, zip, timeZone } = salonDetail;
        form?.setFieldsValue({ companyName, email, phone, address, city, state, zipCode: zip, timeZone });
      }
    },
    close: handleClose
  }));

  return (
    <>
      <Modal open={!!shopId} destroyOnClose={true} width={900} onClose={handleClose}>
        <Spin spinning={isValidating || isLoading || editHooks.pending}>
          <Form form={form} onFinish={handleFinish} className="flex flex-col gap-8">
            <div className="flex flex-col gap-6 ">
              <div className="text-text-5 font-medium text-2xl">Add Account</div>
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2 sm:col-span-1">
                    <Input name={'companyName'} label="Company Name" placeholder="Please enter" required requiredMessage="Please enter" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Input name={'email'} label="Email" placeholder="Please enter" required requiredMessage="Please enter" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <PhoneInput name={'phone'} label="Phone" placeholder="(***) ***-****" required requiredMessage="Please enter" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Input name={'address'} label="Address" placeholder="Please enter" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Input name={'city'} label="City" placeholder="Please enter" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Input name={'state'} label="State" placeholder="Please enter" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Input name={'zipCode'} label="Zip Code" placeholder="Please enter" />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <Select label="Time Zone" options={timezoneOptions} name={'timeZone'} />
                  </div>
                </div>
                <div className="text-md text-text-4">ONLINE LINK</div>
                <Row gutter={[16, 16]}>
                  <Col span={12}>
                    <Row>
                      <Form.Item name="scheduleBook">
                        <Switch labelOn="Schedule Book" labelOff="Schedule Book" />
                      </Form.Item>
                      <Btn
                        icon={<CopyOutlined />}
                        ghost
                        type="text"
                        className="ml-2"
                      >
                        Copy Link
                      </Btn>
                    </Row>
                  </Col>
                  <Col span={8} className="py-1">
                    <Form.Item name="adminMobileWeb">
                      <Switch
                        labelOff="Admin Mobile Web"
                        labelOn="Admin Mobile Web"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={4}></Col>
                </Row>
                <Row gutter={[16, 16]}>
                  <Col span={12} className="py-1">
                    <Form.Item name="customerBook">
                      <Switch labelOn="Customer Book" labelOff="Customer Book" />
                    </Form.Item>
                  </Col>
                  <Col span={12} className="py-1">
                    <Row>
                      <Form.Item name="giftCardOnline">
                        <Switch
                          labelOn="Gift Card Online"
                          labelOff="Gift Card Online"
                        />
                      </Form.Item>
                      <Btn
                        icon={<CopyOutlined />}
                        ghost
                        type="text"
                        className="ml-2"
                      >
                        Copy Link
                      </Btn>
                    </Row>
                  </Col>
                </Row>
              </div>
            </div>
            <div>
              <Form.Item noStyle shouldUpdate>
                {({ getFieldsError }) => {
                  const errors = getFieldsError();
                  const error = flatten(errors.map(o => o.errors))?.length;
                  return <Button disabled={editHooks.pending || error > 0} primary fullWidth onClick={() => form.submit()}>Done</Button>
                }}
              </Form.Item>
            </div>
          </Form>
        </Spin>
      </Modal>
    </>
  );
});
EditSalon.displayName = 'EditSalon';
export default EditSalon;

export const mockSalonData = {
  salonName: "Citron Organic Nail Lounge Salon",
  phone: "(240) 463-3457",
  email: "john.jacob@gmail.com",
  timeZone: "GMT-5: Eastern Standard Time (ET)",
  street: "1532 Liberty Rd. Suite 104",
  city: "Sykesville",
  state: "MD",
  zipCode: "21464",
  scheduleBook: true,
  adminMobileWeb: false,
  customerBook: true,
  giftCardOnline: false,
};
