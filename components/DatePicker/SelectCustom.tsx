"use client";
import { DatePicker, DatePickerProps, InputRef } from "antd";
import clsx from "clsx";
import { forwardRef } from "react";
import IconForDatePicker from "./icons";
import { getSelectStyle } from "./styles";
const inputRef = forwardRef<any, InputRef>((props: any, ref) => <input {...props} ref={ref} className={clsx("!text-text-5 !text-base !font-normal", props?.className || '')} />)
inputRef.displayName = 'DatePickerCustom';
interface DatePickerCustomProps extends DatePickerProps {
  isError?: boolean;
}

const SelectCustom: React.FC<DatePickerCustomProps> = ({
  isError,
  disabled,
  ...props
}) => {

  return (
    <DatePicker
      {...props}
      suffixIcon={<IconForDatePicker type={'calendar'} />}
      className={getSelectStyle({ disabled, error: isError, className: props.className })}
      disabled={disabled}
      components={{ input: inputRef }}
    />
  );
};

export default SelectCustom;
