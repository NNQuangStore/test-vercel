"use client";
import React from "react";
import { Form } from "antd";
import Button from "../Button";
import Select from ".";
import SelectMultiple from "./Multiple";

const InputStoryboard = () => {
  const [form] = Form.useForm();

  const options = [
    { value: "active", label: "Active" },
    { value: "locked", label: "Locked" },
  ];

  return (
    <div className="border-4 border-dotted">
      <div className="text-[24px] font-semibold">Select</div>
      <div className="flex flex-col gap-4">
        <div>
          <div className="text-[16px] font-semibold">Normal</div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <div className="flex-grow">
                <Select options={options} placeholder="placeholder" />
              </div>
              <div className="flex-grow">
                <Select
                  options={options}
                  error="error text"
                  placeholder="placeholder"
                />
              </div>
              <div className="flex-grow">
                <Select options={options} disabled placeholder="placeholder" />
              </div>
              <div className="flex-grow">
                <Select options={options} disabled placeholder="placeholder" />
              </div>
            </div>
          </div>

          <div className="text-[24px] font-semibold">SelectMultiple</div>
          <div className="flex flex-col gap-4">
            <div>
              <div className="text-[16px] font-semibold">Normal</div>
              <div className="flex flex-col gap-2">
                <div className="flex gap-3">
                  <div className="flex-grow">
                    <SelectMultiple
                      options={options}
                      placeholder="placeholder"
                    />
                  </div>
                  <div className="flex-grow">
                    <SelectMultiple
                      options={options}
                      error="error text"
                      placeholder="placeholder"
                    />
                  </div>
                  <div className="flex-grow">
                    <SelectMultiple
                      options={options}
                      disabled
                      placeholder="placeholder"
                    />
                  </div>
                  <div className="flex-grow">
                    <SelectMultiple
                      options={options}
                      disabled
                      placeholder="placeholder"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="text-[16px] font-semibold">
                Select Multiple With label
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex gap-3">
                  <div className="flex-grow">
                    <SelectMultiple
                      options={options}
                      label="Label"
                      placeholder="placeholder"
                    />
                  </div>
                  <div className="flex-grow">
                    <SelectMultiple
                      options={options}
                      error="error text"
                      label="Label"
                      placeholder="placeholder"
                    />
                  </div>
                  <div className="flex-grow">
                    <SelectMultiple
                      options={options}
                      disabled
                      label="Label"
                      placeholder="placeholder"
                    />
                  </div>
                  <div className="flex-grow">
                    <SelectMultiple
                      options={options}
                      required
                      label="Label"
                      placeholder="placeholder"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="text-[16px] font-semibold">
                Select Multiple With Ant Form
              </div>
              <Form form={form} className="flex gap-2">
                <div className="flex gap-1">
                  <div className="w-[320px]">
                    <SelectMultiple
                      options={options}
                      label="Label"
                      placeholder="placeholder"
                      name={"test-multiple"}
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
        <div>
          <div className="text-[16px] font-semibold">With label</div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <div className="flex-grow">
                <Select
                  options={options}
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
              <div className="flex-grow">
                <Select
                  options={options}
                  error="error text"
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
              <div className="flex-grow">
                <Select
                  options={options}
                  disabled
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
              <div className="flex-grow">
                <Select
                  options={options}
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
                <Select
                  options={options}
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

export default InputStoryboard;
