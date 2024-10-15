import { Form } from 'antd';
import { Rule } from 'antd/es/form';
import { useMemo, useRef } from 'react';
import { ErrorText, getInputStyle, labelStyle } from '../styles';
import PureInput from './inputMasked';
import PureInputDecimal3Limit from './inputMaskedDecimal3';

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
  value?: number;
  onChange?: (value?: number) => void;
  className?: string;
  hiddenError?: boolean;
  decimal3?: boolean;
};

const CurrencyInput = ({
  name, rules = [], required, requiredMessage, error, label, placeholder, disabled,
  value, onChange = () => undefined,
  className, hiddenError, decimal3,
}: Props) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const _rule = useMemo(() => {
    if (!required) return rules;
    return rules.concat([{ required: true, message: requiredMessage || 'It is required' }]);
  }, [rules, required, requiredMessage]);

  if (name) {
    return (
      <Item noStyle shouldUpdate>
        {({ getFieldError }) => {
          const _error = getFieldError(name);
          const isError = !!_error.length && !hiddenError;
          return (
            <div className={`flex flex-col ${className}`}>
              {label && <p className={labelStyle}>{label}{required ? <span className='text-error-1 text-sm font-semibold'>*</span> : null}</p>}
              <div className="flex items-center w-full relative">
                <Item name={name} rules={_rule} noStyle>
                  {decimal3 ?
                    <PureInputDecimal3Limit
                      ref={inputRef}
                      className={getInputStyle({ disabled, error: isError })}
                      type="text"
                      placeholder={placeholder}
                      disabled={disabled}
                    />
                    : <PureInput
                      ref={inputRef}
                      className={getInputStyle({ disabled, error: isError })}
                      type="text"
                      placeholder={placeholder}
                      disabled={disabled}
                    />}
                </Item >
              </div>
              {isError &&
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
    <div className={`flex flex-col ${className}`}>
      {label && <p className={labelStyle}>{label}{required ? <span className='text-error-1 text-sm font-semibold'>*</span> : null}</p>}
      <div className="flex items-center w-full relative">
        <span className='absolute left-[10px]'>$</span>
        {decimal3 ?
          <PureInputDecimal3Limit
            ref={inputRef}
            className={getInputStyle({ disabled, error: !!error, className })}
            type="text"
            placeholder={placeholder}
            disabled={disabled}
            value={value}
            onChange={onChange}
          />
          : <PureInput
            ref={inputRef}
            className={getInputStyle({ disabled, error: !!error, className })}
            type="text"
            placeholder={placeholder}
            disabled={disabled}
            value={value}
            onChange={onChange}
          />}
      </div>
      {error && <ErrorText msg={error} />}
    </div>
  );
};

export default CurrencyInput;
