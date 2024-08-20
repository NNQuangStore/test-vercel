'use client'
import Button from "@/components/Button";
import { DatePicker } from "antd";
import dayjs, { Dayjs } from "dayjs";
import React, { useCallback, useMemo, useRef, useState } from 'react'
const classDatePickerCustom =
  "!w-full !py-[6px] !px-[10px] !rounded-[4px] !border !border-border-3 !bg-neutral-3 focus:!border-primary-5 focus:!shadow-btn-secondary !h-[48px]  !text-text-5 !text-lg !font-normal date-picker-custom";
type Props = {
  startDate?: Dayjs;
  value?: Dayjs;
  onChange?: (value: Dayjs) => void;
  placement?: "bottomLeft" | "bottomRight" | "topLeft" | "topRight" | undefined
};
const options = [30, 60, 90];
const ExpireDatePicker = ({ startDate, value, onChange = () => undefined, placement }: Props) => {
  const [open, setOpen] = useState(false);
  const handleChooseOption = (days: number) => () => {
    const _startDate = startDate ? startDate?.clone() : dayjs();
    onChange(_startDate.add(days, 'day'));
    setTimeout(() => setOpen(false), 100);
  };

  const renderExtraFooter = () => {
    return (
      <div className="flex gap-2 mb-2">
        {options.map(o => (<Button onClick={handleChooseOption(o)} primary className="flex-1 w-[auto] !h-[35px]" classNameText="!text-[14px]" key={o}>{o} days</Button>))}
      </div>
    )
  };

  return (
    <DatePicker
      format="MM-DD-YYYY"
      placeholder="MM-DD-YYYY"
      placement={placement}
      showToday={false}
      inputReadOnly
      value={value}
      onChange={onChange}
      open={open}
      onOpenChange={setOpen}
      className={classDatePickerCustom}
      renderExtraFooter={renderExtraFooter}
    />
  )
}

export default ExpireDatePicker;
