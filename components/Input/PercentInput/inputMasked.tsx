/* eslint-disable */

import React, { useCallback, useEffect } from 'react';
import MaskedInput, { conformToMask } from 'react-text-mask';
import createNumberMask from 'text-mask-addons/dist/createNumberMask';
export const unmaskedCurrency = (value: string) => {
  return +(value?.replaceAll('_', '')?.replaceAll('$', '')?.replaceAll(',', '') ?? '');
};
// First, you need to create the `numberMask` with your desired configurations
export const numberMask = createNumberMask({
  prefix: '',
  suffix: '%', // This will put the dollar sign at the end, with a space.
  allowDecimal: true,
  decimalSymbol: '.',
  decimalLimit: 2,
  allowLeadingZeroes: true,
});

const getValue = (value: any) => value;

class CurrencyInputV2Masked extends React.Component {
  input: any = null;
  static defaultProps = {};

  getValue = () => {
    if (!this.input) {
      return null;
    }

    return this.input.getValue();
  };

  triggerFocus = () => this.input.FormComponent.triggerFocus();
  focus = (value = '') => {
    if (!this.input.inputElement) return;
    const el = this.input.inputElement;
    el.value = value;
    el.setSelectionRange(el.value.length, el.value.length);
    el.focus();
  };

  render() {
    return (
      <MaskedInput
        mask={numberMask}
        getValue={getValue}
        {...this.props}
        inputMode='none'
        // @ts-ignore
        ref={ref => (this.input = ref)}
      />
    );
  }
}
const withForwardedRef = (Comp: any) => {
  const handle = (props: any, ref: any) =>
    <Comp {...props} ref={ref} />;

  const name = Comp.displayName || Comp.name;
  handle.displayName = `withForwardedRef(${name})`;

  return React.forwardRef(handle);
};

const CurrencyInputV2MaskedUI = withForwardedRef(CurrencyInputV2Masked);

const Input = ({ value: valueProp, onChange = () => undefined, ...props }: any) => {
  const [value, setValue] = React.useState('');
  useEffect(() => {
    const conformedPhoneNumber = conformToMask(
      valueProp === 0 ? '' : valueProp?.toString() || '',
      numberMask,
      { guide: false }
    );
    const newValue = conformedPhoneNumber.conformedValue;
    setValue(newValue);
  }, [valueProp]);

  const handleOnChange: React.ChangeEventHandler<HTMLInputElement> = useCallback((e) => {
    setValue(e.target.value);
    const value = unmaskedCurrency(e.target.value?.replace('%', ''));
    onChange(isNaN(value) ? 0 : value);
  }, [onChange]);

  return (
    <CurrencyInputV2MaskedUI
      {...props}
      value={value}
      onChange={handleOnChange}
    />
  )
}

export default Input;
