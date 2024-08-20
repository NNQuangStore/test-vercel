'use client'
import { AutoComplete, ConfigProvider, Form } from 'antd';
import { Rule } from 'antd/es/form';
import React, { useMemo } from 'react';
import IconForInput, { ITypeIconInput } from './icons';
import { ErrorText, getInputStyle, labelStyle } from './styles';
import { DefaultOptionType } from 'antd/es/select';
const { Item } = Form;
const InputValue = (props: any) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Select: {
            controlHeight: 48,
            fontSize: 16,
            colorBorder: 'transparent',
            colorPrimaryBorder:'transparent',
            colorBgContainer:'#F6F8FC',
          }
        },
      }}
    >
      <AutoComplete {...props} />
    </ConfigProvider>
  )
}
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
  options?: DefaultOptionType[];
};

const AutoCompleteInput = ({
  suffixIcon, prefixIcon, name, rules = [], required, requiredMessage, error, label, placeholder, disabled,
  value, onChange = () => undefined, options = [],
}: Props) => {
  const _rule = useMemo(() => {
    if (!required) return rules;
    return rules.concat([{ required: true, message: requiredMessage || 'It is required' }])
  }, [rules, required, requiredMessage]);

  if (name) {
    return (
      <Item noStyle shouldUpdate>{
        ({ getFieldError }) => {
          const _error = getFieldError(name);
          return (
            <div className='flex flex-col'>
              {label && <p className={labelStyle}>{label}{required ? <span className='text-error-1 text-sm font-semibold'>*</span> : null}</p>}
              <div className="flex items-center w-full relative">
                {prefixIcon && <div className='absolute left-[10px] w-[20px] h-[20px]'><IconForInput type={prefixIcon} /></div>}
                <Item name={name} rules={_rule} noStyle >

                  <InputValue
                    className={getInputStyle({ disabled, error: !!_error?.length })}
                    placeholder={placeholder}
                    disabled={disabled}
                    options={options}
                  />
                </Item>
                {suffixIcon && <div className='absolute right-[10px] w-[20px] h-[20px]'><IconForInput type={suffixIcon} /></div>}
              </div>
              {!!_error.length &&
                <div className="flex flex-col gap-1">
                  {_error.map(o => <ErrorText key={o} msg={o} />)}
                </div>}
            </div>
          )
        }
      }</Item>
    )
  }

  return (
    <div className='flex flex-col'>
      {label && <p className={labelStyle}>{label}{required ? <span className='text-error-1 text-sm font-semibold'>*</span> : null}</p>}
      <div className="flex items-center w-full relative">
        {prefixIcon && <div className='absolute left-[10px] w-[20px] h-[20px]'><IconForInput type={prefixIcon} /></div>}
        <InputValue
          className={getInputStyle({ disabled, error: !!error, prefixIcon: !!prefixIcon, suffixIcon: !!suffixIcon })}
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          onChange={onChange}
          options={options}
        />
        {suffixIcon && <div className='absolute right-[10px] w-[20px] h-[20px]'><IconForInput type={suffixIcon} /></div>}
      </div>
      {error && <ErrorText msg={error} />}
    </div>
  )
}

export default AutoCompleteInput;
