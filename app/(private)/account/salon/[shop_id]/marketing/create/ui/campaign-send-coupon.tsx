import Input from "@/components/Input";
import InputArea from "@/components/Input/Area";
import { Form, FormInstance } from "antd";
import React from "react";
import ExpireDatePicker from "../../../coupons/ui/ExpireDatePicker";
import CurrencyInput from "@/components/Input/CurrencyInput";
import PercentInput from "@/components/Input/PercentInput";
import Select from "@/components/Select";
import RadioGroup from "@/components/RadioGroup";
import Radio from "@/components/RadioGroup/Radio";
import CampaignImageHandler from "./campaign-image-handler";
import Switch from "@/components/Switch";
import Label from "./label";

const CampaignSendCoupon = ({ form }: { form: FormInstance }) => {
  return (
    <div className="flex flex-col bg-primary-bg-1 p-6 my-6 justify-center">
      <Form.Item name="sendCoupon" noStyle>
        <Switch label="Send Coupon" />
      </Form.Item>
      <Form.Item
        shouldUpdate={(prevValues, currentValues) =>
          prevValues !== currentValues
        }
        noStyle
      >
        {({ getFieldValue }) =>
          getFieldValue("sendCoupon") === true ? (
            <div className="flex gap-4 my-4">
              <div className="flex w-[300px] flex-col items-center">
                <div className="mb-4">
                  <CampaignImageHandler form={form} />
                </div>
                {/* Radio buttons for image selection */}
                <Form.Item name="imageOption">
                  <RadioGroup>
                    <Radio value={"default"} label="Default Image" />
                    <Radio value={"upload"} label="Upload Image" />
                  </RadioGroup>
                </Form.Item>
              </div>
              <div className="flex flex-1 flex-col items-center">
                <div className="flex w-full justify-between gap-4">
                  <div className="flex-1">
                    <Form.Item
                      name="couponCode"
                      rules={[
                        {
                          required: true,
                          message: "Please select the coupon!",
                        },
                      ]}
                    >
                      <Select
                        fullWidth
                        required
                        label="Select Coupon"
                        options={[
                          {
                            value: "12345",
                            label: "Coupon 1",
                          },
                          {
                            value: "123456",
                            label: "Coupon 2",
                          },
                          {
                            value: "123457",
                            label: "Coupon 3",
                          },
                        ]}
                      />
                    </Form.Item>
                  </div>
                  <div className="flex-1">
                    <div className="flex-1 flex-col">
                      <Label text="Promotion" required />
                      <Form.Item
                        name={"promotion"}
                        rules={[
                          {
                            required: true,
                            message: "Please enter promotion value!",
                          },
                        ]}
                      >
                        <div className="flex flex-1">
                          <Form.Item shouldUpdate noStyle>
                            {({ getFieldValue }) => {
                              const discountType =
                                getFieldValue("discountType");
                              if (discountType === "DOLLAR")
                                return (
                                  <CurrencyInput
                                    hiddenError
                                    required
                                    className="flex-1"
                                    name={"discountValue"}
                                    placeholder="$0.00"
                                  />
                                );
                              return (
                                <PercentInput
                                  hiddenError
                                  required
                                  className="flex-1"
                                  name={"discountValue"}
                                  placeholder="0%"
                                />
                              );
                            }}
                          </Form.Item>
                          <Select
                            className="min-w-[130px]"
                            name={"discountType"}
                            options={[
                              { label: "MONEY", value: "DOLLAR" },
                              { label: "PERCENT", value: "PERCENT" },
                            ]}
                          />
                        </div>
                      </Form.Item>
                    </div>
                  </div>
                </div>
                <div className="flex w-full justify-between gap-4">
                  <div className="flex-1">
                    <Form.Item
                      name="titleCoupon"
                      rules={[
                        {
                          required: true,
                          message: "Please select the title!",
                        },
                      ]}
                    >
                      <Input
                        required
                        label="Title"
                        placeholder="Please enter ..."
                      />
                    </Form.Item>
                  </div>
                  <div className="flex-1">
                    <div className="flex-col">
                      <Label text="Expires Date" required />
                      <Form.Item shouldUpdate noStyle>
                        {({ getFieldValue }) => (
                          <Form.Item
                            name="expiresDate"
                            rules={[
                              {
                                required: true,
                                message: "Please select the expiry date!",
                              },
                            ]}
                          >
                            <ExpireDatePicker
                              startDate={getFieldValue("startDate")}
                            />
                          </Form.Item>
                        )}
                      </Form.Item>
                    </div>
                  </div>
                </div>
                <div className="flex w-full justify-between gap-4">
                  <div className="flex-1">
                    <Form.Item
                      name="subtitleCoupon"
                      rules={[
                        {
                          required: true,
                          message: "Please select the sub title!",
                        },
                      ]}
                    >
                      <Input
                        required
                        label="Sub Title"
                        placeholder="Please enter ..."
                      />
                    </Form.Item>
                  </div>
                  <div className="flex-1">
                    <Form.Item
                      name="textCoupon"
                      rules={[
                        {
                          required: true,
                          message: "Please select the text coupon!",
                        },
                      ]}
                    >
                      <InputArea placeholder="Please enter ..." />
                    </Form.Item>
                  </div>
                </div>
              </div>
            </div>
          ) : null
        }
      </Form.Item>
    </div>
  );
};

export default CampaignSendCoupon;
