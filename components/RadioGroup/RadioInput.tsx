'use client'
import { Form } from 'antd';
import { Rule } from 'antd/es/form';
import { useMemo } from 'react';
import RadioGroup from '.';
import { ErrorText, labelStyle } from '../Input/styles';
import Radio from './Radio';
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
  value?: string;
  onChange?: (value?: string) => void;
  options?: { value: any, label: string }[];
};

const RadioInput = ({
  name, rules = [], required, requiredMessage, error, label, placeholder, disabled,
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
                <Item name={name} rules={_rule} noStyle >
                  <RadioGroup disabled={disabled} className='flex flex-wrap gap-1' style={{ display: 'flex', flex: 1, height: 48 }}>
                    {options.map(o => (<Radio className='flex-1' key={o.value} value={o.value} label={o.label} />))}
                  </RadioGroup>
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
        <RadioGroup disabled={disabled} value={value} onChange={e => onChange(e.target.value)} className='flex flex-wrap gap-1'>
          {options.map(o => (<Radio key={o.value} value={o.value} label={o.label} />))}
        </RadioGroup>
      </div>
      {error && <ErrorText msg={error} />}
    </div>
  )
}

export default RadioInput;
