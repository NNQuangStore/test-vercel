// TabSettingReminderBooking.tsx
import Button from "@/components/Button";
import CheckBox from "@/components/CheckBox";
import React from "react";
import { Form } from "antd";
import SMSSendingOut from "./setting-reminder-booking/sms-sending-out";
import { mockProducts, Product } from "./setting-reminder-booking/product-form";

interface TabSettingReminderBooking {}

export const TabSettingReminderBooking: React.FC<
  TabSettingReminderBooking
> = () => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log("Success:", values);
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  const resetForm = () => {
    form.resetFields();
  };

  return (
    <Form
      form={form}
      name="tabSettingReminderBooking"
      initialValues={{
        sendSMSReminderBooking: true,
        customerGroup: "all",
        period: "3 week",
        productAttachment: true,
        shippingAddress: "pickup",
        estimatedTimeOfArrival: "7 days",
        products: mockProducts,
      }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
    >
      <div className="flex flex-col">
        <Form.Item name="sendSMSReminderBooking" valuePropName="checked">
          <CheckBox label="Send SMS Reminder Booking" />
        </Form.Item>
        <Form.Item
          shouldUpdate={(prevValues, currentValues) =>
            prevValues.sendSMSReminderBooking !==
            currentValues.sendSMSReminderBooking
          }
        >
          {({ getFieldValue }) =>
            getFieldValue("sendSMSReminderBooking") ? (
              <SMSSendingOut form={form} productsForm={getFieldValue("products")} />
            ) : null
          }
        </Form.Item>
        <div className="flex justify-end py-6">
          <div className="w-52 mx-2">
            <Button fullWidth onClick={resetForm}>
              Reset
            </Button>
          </div>
          <div className="w-52 mx-2">
            <Button primary fullWidth type="submit">
              Save
            </Button>
          </div>
        </div>
      </div>
    </Form>
  );
};

export default TabSettingReminderBooking;
