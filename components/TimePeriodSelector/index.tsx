"use client";
import { DatePicker, DatePickerProps, Radio, RadioChangeEvent } from "antd";
import React, { useState } from "react";
import IconForTimePeriod from "./icons";
import RadioButton from "./ui/RadioButton";
import dayjs, { Dayjs } from "dayjs";
import clsx from "clsx";

export type TimePeriodType = "date" | "week" | "month" | "year";

const dateFormatMap = {
  date: "YYYY-MM-DD",
  month: "YYYY-MM",
  year: "YYYY",
};
interface TimePeriodSelectorProps {
  onChange?: (
    dateString: string | string[],
    timePeriodType?: TimePeriodType
  ) => void;
  onChangeDate?: (startDate: Dayjs, endDate: Dayjs) => void;
  white?: boolean;
}
const TimePeriodSelector: React.FC<TimePeriodSelectorProps> = ({
  onChange,
  onChangeDate = () => undefined,
  white,
}) => {
  const [timePeriodType, setTimePeriodType] = useState<TimePeriodType>("month");
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(dayjs());

  const customFormat: DatePickerProps["format"] = (value) => {
    if (timePeriodType === "week") {
      const startOfWeek = value.startOf("week").format("MM-DD");
      const endOfWeek = value.endOf("week").format("MM-DD-YYYY");
      return `${startOfWeek} to ${endOfWeek}`;
    }
    if (timePeriodType === "month") {
      return value.format(`MMMM YYYY`);
    }
    return `${value.format(dateFormatMap[timePeriodType])}`;
  };

  const getDates = (selectedDate: Dayjs, timePeriodType: TimePeriodType) => {
    switch (timePeriodType) {
      case 'year':
        return ({ startDate: selectedDate.clone().startOf('year'), endDate: selectedDate.clone().endOf('year') });
      case 'month':
        return ({ startDate: selectedDate.clone().startOf('month'), endDate: selectedDate.clone().endOf('month') });
      case 'week':
        return ({ startDate: selectedDate.clone().startOf('week'), endDate: selectedDate.clone().endOf('week') });
      case 'date':
      default:
        return ({ startDate: selectedDate, endDate: selectedDate });
    }
  };

  const handleChange: DatePickerProps["onChange"] = (date, dateString) => {
    setSelectedDate(date);
    const dates = getDates(date, timePeriodType);
    onChangeDate(dates.startDate, dates.endDate);
    if (onChange) {
      let formattedDate: string | [string, string] = "";
      if (date) {
        if (timePeriodType === "week") {
          const startOfWeek = date.startOf("week").format("MM-DD");
          const endOfWeek = date.endOf("week").format("MM-DD-YYYY");
          formattedDate = [startOfWeek, endOfWeek];
        } else {
          formattedDate = date.format(dateFormatMap[timePeriodType]);
        }
      }
      onChange(formattedDate, timePeriodType);
    }
    // console.log("date", date);
    // console.log("dateString", dateString);
  };

  const handleTimeSelector = (e: RadioChangeEvent) => {
    const newTimePeriodType = e.target.value as TimePeriodType;
    setTimePeriodType(newTimePeriodType);
    const dates = getDates(dayjs(), newTimePeriodType);
    onChangeDate(dates.startDate, dates.endDate);
    setSelectedDate(dayjs());
  };

  return (
    <div className="flex items-center gap-4">
      <div className={clsx("flex items-center border-solid border-[1px] border-border-3 px-2 h-14 rounded-[5px] min-w-[250px] bg-[#F0F4FC]",
        white && 'bg-white'
      )}>
        <IconForTimePeriod type="calendarIcon" />
        <DatePicker
          style={{ paddingRight: 0, flex: 1 }}
          value={selectedDate}
          allowClear={{
            clearIcon: <IconForTimePeriod type="closeIcon" />,
          }}
          variant="borderless"
          onChange={handleChange}
          picker={timePeriodType}
          suffixIcon={null}
          format={customFormat}
          className="custom-datepicker self-stretch font-lg"
        />
      </div>
      <Radio.Group onChange={handleTimeSelector} value={timePeriodType}>
        <div className={clsx("h-14 px-2 bg-[#F0F4FC] flex items-center gap-2 rounded-[5px]",
          white && 'bg-neutral-5',
        )}>
          <RadioButton white={white} label="Day" value="date" />
          <RadioButton white={white} label="Week" value="week" />
          <RadioButton white={white} label="Month" value="month" />
          <RadioButton white={white} label="Year" value="year" />
        </div>
      </Radio.Group>
    </div>
  );
};
export default TimePeriodSelector;
