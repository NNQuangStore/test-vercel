"use client";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Modal from "@/components/Modal";
import Select from "@/components/Select";
import { timezoneOptions } from "@/utils/timezone";
import { Form, Spin } from "antd";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import PhoneInput from "@/components/Input/PhoneInput";
import { flatten } from "lodash";
// import {
//   IApiCreateSalonAccountBodyData,
//   useCreateSalonAccount,
// } from "../../salon/services/createSalonAccount";
import {
  // ISalonDetailResData,
  useGetSalonDetail,
} from "../../salon/services/getSalonDetail";
import {
  IApiUpdateSalonDetail,
  useUpdateSalonAccount,
} from "../../salon/services/updateSalonAccount";
import ChangePassword from "./ChangePassword";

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
export const useEditSalonDetailRef = () => useRef<Ref>(null);
type Props = {
  accountId: string;
};
const EditSalonDetail = forwardRef<Ref, Props>(({ accountId }, ref) => {
  const [shopId, setShopId] = useState<string | null>(null);
  const editHooks = useUpdateSalonAccount(accountId);
  const [form] = Form.useForm();

  const { isLoading, data: salonDetail } = useGetSalonDetail(
    shopId || "",
    form
  );

  const handleClose = () => setShopId(null);

  const handleFinish = async (values: IFormValues) => {
    if (!salonDetail) return;
    const data: IApiUpdateSalonDetail = {
      accountId: salonDetail.accountId,
      shopId: salonDetail.id,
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
            <div className="text-text-5 font-medium text-2xl">Edit Account</div>
            <div className="flex flex-col gap-4">
              <p className="text-text-4 font-semibold text-lg">INFORMATION</p>
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2 sm:col-span-1">
                  <Input
                    name={"companyName"}
                    label="Business Name"
                    placeholder="Please enter"
                    required
                    requiredMessage="Please enter"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <PhoneInput
                    name={"phone"}
                    label="Phone"
                    placeholder="(***) ***-****"
                    required
                    requiredMessage="Please enter"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Input
                    name={"email"}
                    label="Email"
                    placeholder="Please enter"
                    required
                    requiredMessage="Please enter"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Select
                    required
                    label="Time Zone"
                    options={timezoneOptions}
                    name={"timeZone"}
                  />
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <Input
                    required
                    name={"address"}
                    label="Street"
                    placeholder="Please enter"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Input
                    required
                    name={"city"}
                    label="City"
                    placeholder="Please enter"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Input
                    required
                    name={"state"}
                    label="State"
                    placeholder="Please enter"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <Input
                    required
                    name={"zipCode"}
                    label="Zip Code"
                    placeholder="Please enter"
                  />
                </div>
              </div>
            </div>
            <ChangePassword />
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
                    Done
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
EditSalonDetail.displayName = "EditSalonDetail";
export default EditSalonDetail;
