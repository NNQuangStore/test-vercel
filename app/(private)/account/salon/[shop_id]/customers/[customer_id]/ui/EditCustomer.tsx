"use client";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Modal from "@/components/Modal";
import Select from "@/components/Select";
import { Form, Spin } from "antd";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import PhoneInput from "@/components/Input/PhoneInput";
import { flatten } from "lodash";
import { useUpdateCustomerAccount } from "../services/useUpdateCustomerAccount";
import { useGetCustomerDetail } from "../services/useGetCustomerDetail";
import CheckBox from "@/components/CheckBox";

export interface IFormValues {
  companyName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  timeZone: string;
}

type Ref = {
  open: (shopId: string) => void;
  close: () => void;
};
export const useEditCustomerDetailRef = () => useRef<Ref>(null);
type Props = {
  accountId: string;
};
const EditCustomer = forwardRef<Ref, Props>(({ accountId }, ref) => {
  const [shopId, setShopId] = useState<string | null>(null);
  const editHooks = useUpdateCustomerAccount(accountId);
  const [form] = Form.useForm();

  const { isLoading, data: customerDetail } = useGetCustomerDetail(
    shopId || "",
    form
  );

  const handleClose = () => setShopId(null);

  const handleFinish = async (values: IFormValues) => {
    if (!customerDetail) return;
    const data: any = {
      accountId: customerDetail.accountId,
      shopId: customerDetail.id,
      address: values.address,
      city: values.city,
      email: values.email,
      phone: values.phone.replace(/[^0-9]/g, ""),
      state: values.state,
      timeZone: values.timeZone,
      zip: values.zipCode,
      companyName: values.companyName,
    };
    try {
      await editHooks.call(data);
      handleClose();
    } catch (error) {}
  };

  useImperativeHandle(ref, () => ({
    open: (_shopId) => {
      form.resetFields();
      setShopId(_shopId);
    },
    close: handleClose,
  }));

  return (
    <Modal
      open={!!shopId}
      destroyOnClose={true}
      width={900}
      onClose={handleClose}
    >
      <Spin spinning={isLoading || editHooks.pending}>
        <Form
          form={form}
          onFinish={handleFinish}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-6 ">
            <div className="text-text-5 font-medium text-2xl">
              Edit Customer
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-text-4 font-semibold text-lg">
                CUSTOMER INFORMATION
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2 sm:col-span-1">
                  <Input
                    name={"first_name"}
                    label="First Name"
                    placeholder="Please enter"
                    requiredMessage="Please enter"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <PhoneInput
                    name={"last_name"}
                    label="Last Name"
                    placeholder="(***) ***-****"
                    requiredMessage="Please enter"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Input
                    name={"email"}
                    label="birthday"
                    placeholder="Please enter"
                    requiredMessage="Please enter"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Input
                    name={"phone"}
                    label="Phone"
                    placeholder="Please enter"
                    requiredMessage="Please enter"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Input
                    name={"email"}
                    label="Email"
                    placeholder="Please enter"
                    requiredMessage="Please enter"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Select label="Group" name={"group"} />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-text-4 font-semibold text-lg">
                CUSTOMER’s PROBLEMS
              </p>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 px-6">
                <Form.Item noStyle>
                  <CheckBox label="Diabetes" labelGap={6} />
                </Form.Item>
                <Form.Item noStyle>
                  <CheckBox label="Nail Infection" labelGap={6} />
                </Form.Item>
                <Form.Item noStyle>
                  <CheckBox label="Hypersensitive" labelGap={6} />
                </Form.Item>
                <Form.Item noStyle>
                  <CheckBox label="Skin Irritation" labelGap={6} />
                </Form.Item>
                <Form.Item noStyle>
                  <CheckBox label="Allergies" labelGap={6} />
                </Form.Item>
                <Form.Item noStyle>
                  <CheckBox label="Corns" labelGap={6} />
                </Form.Item>
                <Form.Item noStyle>
                  <CheckBox label="Swelling" labelGap={6} />
                </Form.Item>
              </div>
            </div>
          </div>
          <div>
            <Form.Item noStyle shouldUpdate>
              {({ getFieldsError }) => {
                const errors = getFieldsError();
                const error = flatten(errors.map((o) => o.errors))?.length;
                return (
                  <Button
                    disabled={editHooks.pending || error > 0}
                    primary
                    fullWidth
                    onClick={() => form.submit()}
                  >
                    Save
                  </Button>
                );
              }}
            </Form.Item>
          </div>
        </Form>
      </Spin>
    </Modal>
  );
});
EditCustomer.displayName = "EditCustomer";
export default EditCustomer;
