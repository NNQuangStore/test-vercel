import { colorsSet } from "@/tailwind.config";
import { ConfigProvider, Radio } from "antd";
import clsx from "clsx";
import React from "react";

type TimePeriodType = "date" | "week" | "month" | "year";
type RadioButtonType = {
  value: TimePeriodType;
  label: string;
  white?: boolean;
};

const RadioButton: React.FC<RadioButtonType> = ({ value, label, white }) => {
  return (
    <div>
      <ConfigProvider
        theme={{
          components: {
            Radio: {
              buttonBg: white ? '#D4D7E4' : "#F0F4FC",
              buttonCheckedBg: white ? colorsSet['primary-active'] : colorsSet["primary-5"],
            },
          },
        }}
      >
        <Radio.Button value={value} className={clsx("antd-radio-button-custom", white && ' !h-[47px]')}>
          <div className="h-full flex items-center">{label}</div>
        </Radio.Button>
      </ConfigProvider>
    </div>
  );
};

export default RadioButton;
