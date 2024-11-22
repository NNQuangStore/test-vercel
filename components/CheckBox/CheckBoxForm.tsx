'use client'
import { Form } from 'antd';
import { Rule } from 'antd/es/form';
import { useMemo } from 'react';
import { ErrorText, labelStyle } from '../Input/styles';
import CheckBoxInput from './CheckBoxInput';
const { Item } = Form;
type Props = {
  name?: any;
  rules?: Rule[];
  required?: boolean;
  requiredMessage?: string;
  error?: string;
  label?: string;
  checkboxLabel?: string;
  placeholder?: string;
  disabled?: boolean;
  value?: boolean;
  onChange?: (value?: boolean) => void;
};

const CheckBoxForm = ({
  name, rules = [], required, requiredMessage, error, label,
  value, onChange = () => undefined, checkboxLabel = ''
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
              <div className="flex items-center w-full relative" >
                <Item name={name} rules={_rule} noStyle >
                  <CheckBoxInput label={checkboxLabel} className='flex flex-1 h-[48px]' />
                </Item>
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
        <CheckBoxInput label={checkboxLabel} value={value} onChange={onChange} />
      </div>
      {error && <ErrorText msg={error} />}
    </div>
  )
}

export default CheckBoxForm;
