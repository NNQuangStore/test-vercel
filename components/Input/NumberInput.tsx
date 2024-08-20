import { Form } from 'antd';
import { Rule } from 'antd/es/form';
import React, { useMemo, useState } from 'react';
import IconForInput, { ITypeIconInput } from './icons';
import { ErrorText, getInputStyle, labelStyle } from './styles';
import MaskedInput from 'react-text-mask';
import { createNumberMask } from 'text-mask-addons';
const mask = createNumberMask({
  prefix: '',
  suffix: '', // This will put the dollar sign at the end, with a space.
  allowDecimal: false,
});

const PureInput = ({ value, onChange = () => undefined, ...props }: any) => (
  <MaskedInput
    {...props}
    mask={mask}
    value={value || ''}
    onChange={e => onChange(+(e.target.value || ''))}
  />
)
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
  value?: number;
  onChange?: (value?: number) => void;
};

const NumberInput = ({
  prefixIcon, name, rules = [], required, requiredMessage, error, label, placeholder = '(000) 000-0000', disabled,
  value, onChange = () => undefined,
}: Props) => {

  const _rule = useMemo(() => {
    if (!required) return rules;
    return rules.concat([{ required: true, message: requiredMessage || 'It is required' }]);
  }, [rules, required, requiredMessage]);

  if (name) {
    return (
      <Item noStyle shouldUpdate>
        {({ getFieldError }) => {
          const _error = getFieldError(name);
          return (
            <div className='flex flex-col'>
              {label && <p className={labelStyle}>{label}{required ? <span className='text-error-1 text-sm font-semibold'>*</span> : null}</p>}
              <div className="flex items-center w-full relative">
                {prefixIcon && <div className='absolute left-[10px] w-[20px] h-[20px]'><IconForInput type={prefixIcon} /></div>}
                <Item name={name} rules={_rule} noStyle>
                  <PureInput
                    className={getInputStyle({ disabled, error: !!_error?.length })}
                    type={"text"}
                    placeholder={placeholder}
                    disabled={disabled}
                  />
                </Item>
              </div>
              {!!_error.length &&
                <div className="flex flex-col gap-1">
                  {_error.map(o => <ErrorText key={o} msg={o} />)}
                </div>}
            </div>
          );
        }}
      </Item>
    );
  }

  return (
    <div className='flex flex-col'>
      {label && <p className={labelStyle}>{label}{required ? <span className='text-error-1 text-sm font-semibold'>*</span> : null}</p>}
      <div className="flex items-center w-full relative">
        {prefixIcon && <div className='absolute left-[10px] w-[20px] h-[20px]'><IconForInput type={prefixIcon} /></div>}
        <PureInput
          className={getInputStyle({ disabled, error: !!error, prefixIcon: !!prefixIcon })}
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          onChange={onChange}
        />
      </div>
      {error && <ErrorText msg={error} />}
    </div>
  );
};

export default NumberInput;
