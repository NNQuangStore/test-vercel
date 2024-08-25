import { colorsSet } from "@/tailwind.config";
import { ConfigProvider, Radio } from "antd";
import React from "react";

type TimePeriodType = "date" | "week" | "month" | "year";
type RadioButtonType = {
  value: TimePeriodType;
  label: string;
};

const RadioButton: React.FC<RadioButtonType> = ({ value, label }) => {
  return (
    <div>
      <ConfigProvider
        theme={{
          components: {
            Radio: {
              buttonBg: "#F0F4FC",
              buttonCheckedBg: colorsSet["primary-5"],
            },
          },
        }}
      >
        <Radio.Button value={value} className="antd-radio-button-custom">
          <div className="h-full flex items-center">{label}</div>
        </Radio.Button>
      </ConfigProvider>
    </div>
  );
};

export default RadioButton;
