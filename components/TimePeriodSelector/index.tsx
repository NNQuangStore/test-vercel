"use client";
import { DatePicker, DatePickerProps, Radio, RadioChangeEvent } from "antd";
import React, { useState } from "react";
import IconForTimePeriod from "./icons";
import RadioButton from "./ui/RadioButton";
import { Dayjs } from "dayjs";

export type TimePeriodType = "date" | "week" | "month" | "year";

interface TimePeriodSelectorProps {
  onChange?: (
    dateString: string | string[],
    timePeriodType?: TimePeriodType
  ) => void;
}
const TimePeriodSelector: React.FC<TimePeriodSelectorProps> = ({
  onChange,
}) => {
  const [timePeriodType, setTimePeriodType] = useState<TimePeriodType>("date");
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);

  const dateFormatMap = {
    date: "YYYY-MM-DD",
    month: "YYYY-MM",
    year: "YYYY",
  };

  const customFormat: DatePickerProps["format"] = (value) => {
    if (timePeriodType === "week") {
      const startOfWeek = value.startOf("week").format("MM-DD");
      const endOfWeek = value.endOf("week").format("MM-DD-YYYY");
      return `${startOfWeek} to ${endOfWeek}`;
    }
    return `${value.format(dateFormatMap[timePeriodType])}`;
  };

  const handleChange: DatePickerProps["onChange"] = (date, dateString) => {
    setSelectedDate(date);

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
    setSelectedDate(null);
  };

  return (
    <div className="flex items-center gap-6">
      <div className="flex items-center border-solid border-[1px] border-border-3 px-2 h-14 rounded-[5px] min-w-[210px]">
        <IconForTimePeriod type="calendarIcon" />
        <DatePicker
          style={{ paddingRight: 0 }}
          value={selectedDate}
          allowClear={{
            clearIcon: <IconForTimePeriod type="closeIcon" />,
          }}
          variant="borderless"
          onChange={handleChange}
          picker={timePeriodType}
          suffixIcon={null}
          format={customFormat}
          className="custom-datepicker"
        />
      </div>
      <Radio.Group onChange={handleTimeSelector} value={timePeriodType}>
        <div className="h-14 px-4 bg-[#F0F4FC] flex items-center gap-6 rounded-[5px]">
          <RadioButton label="Day" value="date" />
          <RadioButton label="Week" value="week" />
          <RadioButton label="Month" value="month" />
          <RadioButton label="Year" value="year" />
        </div>
      </Radio.Group>
    </div>
  );
};
export default TimePeriodSelector;
