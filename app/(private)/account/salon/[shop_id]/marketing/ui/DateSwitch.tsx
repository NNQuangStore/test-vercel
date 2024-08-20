import React from "react";

type Props = {
  title: string;
  date: string;
};

const DateSwitch: React.FC<Props> = ({ title, date }) => {
  return (
    <div className="flex flex-col gap-1 pl-[6px]">
      <div className="text-left text-text-5 text-[16px] font-medium">
        {title}
      </div>
      <div className="text-left text-text-4">{date}</div>
    </div>
  );
};

export default DateSwitch;
