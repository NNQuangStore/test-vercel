"use client";
import React from "react";
import Input from ".";
import { Form } from "antd";
import Button from "../Button";
import InputArea from "./Area";
import PasswordInput from "./PasswordInput";
import CurrencyInput from "./CurrencyInput";
import PhoneInput from "./PhoneInput";
import AreaInputSuggest from "./AreaSuggestionInput";

const InputStoryboard = () => {
  return (
    <div className="border-4 border-dotted">
      <div className="text-[24px] font-semibold">Input</div>
      <div className="flex flex-col gap-4">
        <div>
          <div className="text-[16px] font-semibold">Normal</div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <div className="w-[320px]">
                <Input placeholder="placeholder" />
              </div>
              <div className="w-[320px]">
                <Input error="error text" placeholder="placeholder" />
              </div>
              <div className="w-[320px]">
                <Input disabled placeholder="placeholder" />
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="text-[16px] font-semibold">With label</div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <div className="w-[320px]">
                <Input label="Label" placeholder="placeholder" />
              </div>
              <div className="w-[320px]">
                <Input
                  error="error text"
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
              <div className="w-[320px]">
                <Input disabled label="Label" placeholder="placeholder" />
              </div>
              <div className="w-[320px]">
                <Input required label="Label" placeholder="placeholder" />
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="text-[16px] font-semibold">With Ant Form</div>
          <Form className="flex  gap-2">
            <div className="flex gap-1">
              <div className="w-[320px]">
                <Input
                  label="Label"
                  placeholder="placeholder"
                  name={"test"}
                  required
                />
              </div>
              <div className="w-[320px]">
                <AreaInputSuggest
                  required={true}
                  name={"test_sugesstion"}
                  label="Suggestion"
                  placeholder="Suggestion"
                  suggestOptions={[
                    "Name",
                    "Business name",
                    "Service name",
                    "Link coupon",
                    "Birthday",
                  ]}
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

        <div>
          <div className="text-[16px] font-semibold">With Prefix suffix</div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <div className="w-[320px]">
                <Input
                  suffixIcon="pencil"
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
              <div className="w-[320px]">
                <Input
                  prefixIcon="pencil"
                  error="error text"
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
              <div className="w-[320px]">
                <Input
                  suffixIcon="pencil"
                  prefixIcon="pencil"
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="text-[16px] font-semibold">Area Input</div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <div className="w-[320px]">
                <InputArea
                  suffixIcon="pencil"
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
              <div className="w-[320px]">
                <InputArea
                  prefixIcon="pencil"
                  error="error text"
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
              <div className="w-[320px]">
                <InputArea
                  suffixIcon="pencil"
                  prefixIcon="pencil"
                  label="Label"
                  placeholder="placeholder"
                />
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="text-[16px] font-semibold">Password Input</div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <div className="w-[320px]">
                <PasswordInput label="Label" placeholder="placeholder" />
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="text-[16px] font-semibold">Currency Input</div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <div className="w-[320px]">
                <CurrencyInput label="price" placeholder="placeholder" />
              </div>
            </div>
          </div>
        </div>
        <div className="w-[320px]">
          <AreaInputSuggest
            label="test"
            suggestOptions={[
              "Name",
              "Business name",
              "Service name",
              "Link coupon",
              "Birthday",
            ]}
          />
        </div>
        <div className="w-[320px]">
          <div className="text-[16px] font-semibold">Phone Input</div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-3">
              <div className="w-[320px]">
                <PhoneInput label="phone" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputStoryboard;
