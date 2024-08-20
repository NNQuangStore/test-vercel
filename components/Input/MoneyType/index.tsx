"use client";

import { Form } from "antd";
import { Rule } from "antd/es/form";
import React, { useMemo, useState } from "react";
import IconForInput, { ITypeIconInput } from "../icons";
import { ErrorText, getInputStyle, labelStyle } from "../styles";
import Select from "@/components/Select";

const { Item } = Form;

type Props = {
  name?: any;
  rules?: Rule[];
  required?: boolean;
  requiredMessage?: string;
  error?: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  prefixIcon?: ITypeIconInput;
  suffixIcon?: ITypeIconInput;
  value?: string;
  onChange?: (value?: string) => void;
};

const MoneyTypeInput = ({
  suffixIcon,
  prefixIcon,
  name,
  rules = [],
  required,
  requiredMessage,
  error,
  label,
  placeholder,
  disabled,
  value,
  onChange = () => undefined,
}: Props) => {
  const [currencyType, setCurrencyType] = useState<"dollar" | "percent">(
    "dollar"
  );

  const _rule = useMemo(() => {
    if (!required) return rules;
    return rules.concat([
      { required: true, message: requiredMessage || "It is required" },
    ]);
  }, [rules, required, requiredMessage]);

  const handleTypeChange = (_value?: string) => {
    const selectedType = _value as "dollar" | "percent";
    let newValue = value?.replace(/[%$]/g, "");
    newValue = selectedType === "dollar" ? `$${newValue}` : `${newValue}%`;
    onChange && onChange(newValue);
    setCurrencyType(selectedType);
  };
  const options = [
    {
      value: "dollar",
      label: "Dollar",
    },
    {
      value: "percent",
      label: "Percent",
    },
  ];
  if (name) {
    return (
      <Item name={name} rules={_rule} noStyle>
        <Item noStyle shouldUpdate>
          {({ getFieldError }) => {
            const _error = getFieldError(name);
            return (
              <div className="flex flex-col">
                {label && (
                  <p className={labelStyle}>
                    {label}
                    {required ? (
                      <span className="text-error-1 text-sm font-semibold">
                        *
                      </span>
                    ) : null}
                  </p>
                )}
                <div className="flex items-center w-full relative">
                  {prefixIcon && (
                    <div className="absolute left-[10px] w-[20px] h-[20px]">
                      <IconForInput type={prefixIcon} />
                    </div>
                  )}
                  <input
                    className={getInputStyle({
                      disabled,
                      error: !!_error?.length,
                    })}
                    type="text"
                    placeholder={placeholder}
                    disabled={disabled}
                    value={value?.replace(/[%$]/g, "")}
                    onChange={(e) => onChange && onChange(e.target.value)}
                    style={{
                      borderTopRightRadius: 0,
                      borderBottomRightRadius: 0,
                    }}
                  />
                  <Select
                    value={currencyType}
                    onChange={handleTypeChange}
                    options={options}
                  />
                  {suffixIcon && (
                    <div className="absolute right-[10px] w-[20px] h-[20px]">
                      <IconForInput type={suffixIcon} />
                    </div>
                  )}
                </div>
                {!!_error.length && (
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
    <div className="flex flex-col">
      {label && (
        <p className={labelStyle}>
          {label}
          {required ? (
            <span className="text-error-1 text-sm font-semibold">*</span>
          ) : null}
        </p>
      )}
      <div className="flex items-center w-full relative">
        {prefixIcon && (
          <div className="absolute left-[10px] w-[20px] h-[20px]">
            <IconForInput type={prefixIcon} />
          </div>
        )}
        <input
          className={getInputStyle({
            disabled,
            error: !!error,
            prefixIcon: !!prefixIcon,
            suffixIcon: !!suffixIcon,
          })}
          type="text"
          placeholder={placeholder}
          disabled={disabled}
          value={value?.replace(/[%$]/g, "")}
          onChange={(e) => onChange && onChange(e.target.value)}
          style={{
            borderTopRightRadius: 0,
            borderBottomRightRadius: 0,
          }}
        />
        <Select
          value={currencyType}
          onChange={handleTypeChange}
          options={options}
        />

        {suffixIcon && (
          <div className="absolute right-[10px] w-[20px] h-[20px]">
            <IconForInput type={suffixIcon} />
          </div>
        )}
      </div>
      {error && <ErrorText msg={error} />}
    </div>
  );
};

export default MoneyTypeInput;
