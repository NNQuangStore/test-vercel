"use client";
import React from "react";
import { Form } from "antd";
import Button from "../Button";
import DatePicker from ".";

const DatePickerStoryboard = () => {
  const [form] = Form.useForm();
  return (
    <div className="border-4 border-dotted">
      <div className="text-[24px] font-semibold">DatePicker</div>
      <div className="flex flex-col gap-4">
        <div>
          <div className="text-[16px] font-semibold">Normal</div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <div className="flex-grow">
                <DatePicker placeholder="placeholder" />
              </div>
              <div className="flex-grow">
                <DatePicker
                  error="error text"
                  placeholder="placeholder"
                />
              </div>
              <div className="flex-grow">
                <DatePicker disabled placeholder="placeholder" />
              </div>
              <div className="flex-grow">
                <DatePicker disabled placeholder="placeholder" />
              </div>
            </div>
          </div>

        </div>
        <div>
          <div className="text-[16px] font-semibold">With label</div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <div className="flex-grow">
                <DatePicker
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
              <div className="flex-grow">
                <DatePicker
                  error="error text"
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
              <div className="flex-grow">
                <DatePicker
                  disabled
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
              <div className="flex-grow">
                <DatePicker
                  required
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="text-[16px] font-semibold">With Ant Form</div>
          <Form form={form} className="flex gap-2">
            <div className="flex gap-1">
              <div className="w-[320px]">
                <DatePicker
                  label="Label"
                  placeholder="placeholder"
                  name={"hahaah"}
                  required
                />
              </div>
            </div>
            <div>
              <div className="h-[1.25rem]"></div>
              <Button type="submit" primary>
                Submit
              </Button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default DatePickerStoryboard;
