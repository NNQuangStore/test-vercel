"use client";
import { DatePickerProps, Form, SelectProps } from "antd";
import { Rule } from "antd/es/form";
import React, { useMemo } from "react";
import { ErrorText, labelStyle } from "./styles";
import SelectCustom from "./SelectCustom";
import { Dayjs } from 'dayjs';
const { Item } = Form;

interface Props extends DatePickerProps {
  name?: any;
  rules?: Rule[];
  required?: boolean;
  requiredMessage?: string;
  error?: string;
  label?: string;
  fullWidth?: boolean;
}

const DatePicker = ({
  name,
  rules = [],
  required,
  requiredMessage,
  error,
  label,
  fullWidth,
  ...props
}: Props) => {
  const _rule = useMemo(() => {
    if (!required) return rules;
    const baseRules = Array.isArray(rules) ? rules : [];
    return baseRules.concat([
      { required: true, message: requiredMessage || "It is required" },
    ]);
  }, [rules, required, requiredMessage]);

  if (name) {
    return (
      <Item name={name} rules={_rule} noStyle>
        <Item shouldUpdate noStyle>
          {({ getFieldValue, setFieldsValue, getFieldError }) => {
            const _error = getFieldError(name);
            const value = getFieldValue(name);

            const handleChange = (newValue?: Dayjs) => {
              setFieldsValue({ [name]: newValue || "" });
            };
            return (
              <div className={`flex flex-col ${fullWidth ? "w-full" : ''}`}>
                {label && (
                  <p className={labelStyle}>
                    {label}
                    {required && (
                      <span className="text-error-1 text-sm font-semibold">
                        *
                      </span>
                    )}
                  </p>
                )}
                <div className="flex items-center w-full relative">
                  <SelectCustom
                    value={value}
                    onChange={handleChange}
                    {...props}
                    isError={!!_error.length}
                  />
                </div>
                {!!_error?.length && (
                  <div className="flex flex-col gap-1">
                    {_error.map((o) => (
                      <ErrorText key={o} msg={o} />
                    ))}
                  </div>
                )}
              </div>
            );
          }}
        </Item>
      </Item>
    );
  }

  return (
    <div className={`flex flex-col ${fullWidth ? "w-full" : ''}`}>
      {label && (
        <p className={labelStyle}>
          {label}
          {required && (
            <span className="text-error-1 text-sm font-semibold">*</span>
          )}
        </p>
      )}
      <div className="flex items-center w-full relative">
        <SelectCustom {...props} isError={!!error} />
      </div>
      {error && <ErrorText msg={error} />}
    </div>
  );
};

export default DatePicker;
