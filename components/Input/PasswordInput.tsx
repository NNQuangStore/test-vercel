import { Form } from 'antd';
import { Rule } from 'antd/es/form';
import React, { useMemo, useState } from 'react';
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
  value?: string;
  onChange?: (value?: string) => void;
};

const PasswordInput = ({
  prefixIcon, name, rules = [], required, requiredMessage, error, label, placeholder, disabled,
  value, onChange = () => undefined,
}: Props) => {
  const [passwordVisible, setPasswordVisible] = useState(false);

  const _rule = useMemo(() => {
    if (!required) return rules;
    return rules.concat([{ required: true, message: requiredMessage || 'It is required' }]);
  }, [rules, required, requiredMessage]);

  const handleTogglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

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
                  <input
                    className={getInputStyle({ disabled, error: !!_error?.length })}
                    type={passwordVisible ? "text" : "password"}
                    placeholder={placeholder}
                    disabled={disabled}
                  />
                </Item>
                <div className='absolute right-[10px] w-[20px] h-[20px]' onClick={handleTogglePasswordVisibility} style={{ cursor: 'pointer' }}>
                  <IconForInput type={passwordVisible ? 'eyeNoIcon' : 'eyeIcon'} />
                </div>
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
        <input
          className={getInputStyle({ disabled, error: !!error, prefixIcon: !!prefixIcon })}
          type={passwordVisible ? "text" : "password"}
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          onChange={e => onChange(e.target.value)}
        />
        <div className='absolute right-[10px] w-[20px] h-[20px]' onClick={handleTogglePasswordVisibility} style={{ cursor: 'pointer' }}>
          <IconForInput type={passwordVisible ? 'eyeNoIcon' : 'eyeIcon'} />
        </div>
      </div>
      {error && <ErrorText msg={error} />}
    </div>
  );
};

export default PasswordInput;
