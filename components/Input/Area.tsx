'use client'
import { Form } from 'antd';
import { Rule } from 'antd/es/form';
import React, { useMemo } from 'react';
import IconForInput, { ITypeIconInput } from './icons';
import { ErrorText, getInputStyle, labelStyle } from './styles';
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

const InputArea = ({
  suffixIcon, prefixIcon, name, rules = [], required, requiredMessage, error, label, placeholder, disabled,
  value, onChange = () => undefined,
}: Props) => {
  const _rule = useMemo(() => {
    if (!required) return rules;
    return rules.concat([{ required: true, message: requiredMessage || 'It is required' }])
  }, [rules, required, requiredMessage]);

  if (name) {
    return (
      <Item name={name} rules={_rule} noStyle >
        <Item noStyle shouldUpdate>{
          ({ getFieldError }) => {
            const _error = getFieldError(name);
            return (
              <div className='flex flex-col'>
                {label && <p className={labelStyle}>{label}{required ? <span className='text-error-1 text-sm font-semibold'>*</span> : null}</p>}
                <div className="flex w-full relative">
                  {prefixIcon && <div className='absolute top-[8px] left-[10px] w-[20px] h-[20px]'><IconForInput type={prefixIcon} /></div>}
                  <textarea className={getInputStyle({ disabled, error: !!_error?.length, multiple: true })}
                    placeholder={placeholder}
                    disabled={disabled}
                    rows={3}
                  />
                  {suffixIcon && <div className='absolute top-[8px] right-[10px] w-[20px] h-[20px]'><IconForInput type={suffixIcon} /></div>}
                </div>
                {!!_error.length &&
                  <div className="flex flex-col gap-1">
                    {_error.map(o => <ErrorText key={o} msg={o} />)}
                  </div>}
              </div>
            )
          }
        }</Item>
      </Item >
    )
  }

  return (
    <div className='flex flex-col'>
      {label && <p className={labelStyle}>{label}{required ? <span className='text-error-1 text-sm font-semibold'>*</span> : null}</p>}
      <div className="flex w-full relative">
        {prefixIcon && <div className='absolute top-[8px] left-[10px] w-[20px] h-[20px]'><IconForInput type={prefixIcon} /></div>}
        <textarea className={getInputStyle({ disabled, error: !!error, prefixIcon: !!prefixIcon, suffixIcon: !!suffixIcon, multiple: true })}
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          rows={3}
          onChange={e => onChange(e.target.value)}
        />
        {suffixIcon && <div className='absolute top-[8px] right-[10px] w-[20px] h-[20px]'><IconForInput type={suffixIcon} /></div>}
      </div>
      {error && <ErrorText msg={error} />}
    </div>
  )
}

export default InputArea;
