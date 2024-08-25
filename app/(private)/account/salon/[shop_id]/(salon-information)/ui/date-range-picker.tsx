import type { TimeRangePickerProps } from "antd";
import { DatePicker } from "antd";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import React from "react";
import "./style.css";
const { RangePicker } = DatePicker;

interface DateRangePickerProps {
  onChange: (dates: null | (Dayjs | null)[], dateStrings: string[]) => void;
}
const DateRangePicker: React.FC<DateRangePickerProps> = ({ onChange }) => {
  const _onChange = (dates: null | (Dayjs | null)[], dateStrings: string[]) => {
    onChange(dates, dateStrings);
  };

  const rangePresets: TimeRangePickerProps["presets"] = [
    { label: "All time", value: [dayjs().add(-20, "y"), dayjs().add(20, "y")] },
    { label: "Yesterday", value: [dayjs().add(-1, "d"), dayjs().add(-1, "d")] },
    { label: "Today", value: [dayjs(), dayjs()] },
    { label: "Week", value: [dayjs().startOf("w"), dayjs().endOf("w")] },
    { label: "Month", value: [dayjs().startOf("M"), dayjs().endOf("M")] },
    { label: "Last 7 Days", value: [dayjs().add(-7, "d"), dayjs()] },
    { label: "Last 14 Days", value: [dayjs().add(-14, "d"), dayjs()] },
    { label: "Custom", value: [null, null] },
  ];
  return (
    <RangePicker
      presets={rangePresets}
      onChange={_onChange}
      dropdownClassName="createDateRangePicker"
      className="createDateRangePicker"
    />
  );
};
export default DateRangePicker;
