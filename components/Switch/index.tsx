"use client";
import React from "react";
import { ConfigProvider, Switch as SwitchAnt } from "antd";
import clsx from "clsx";
type Props = {
  value?: boolean;
  onChange?: (value: boolean) => void;
  onClick?: () => void;
  labelOn?: string;
  labelOff?: string;
  label?: string | React.ReactNode;
  className?: string;
};
const Switch = ({
  value,
  onClick = () => undefined,
  onChange = () => undefined,
  labelOn,
  labelOff,
  label,
  className,
}: Props) => {
  return (
    <ConfigProvider theme={{ token: { colorPrimary: "#007185" } }}>
      <div className={clsx("flex items-center gap-1", className)}>
        <SwitchAnt checked={value} onChange={onChange} onClick={onClick} />
        <button
          type="button"
          className="flex items-center gap-1"
          onClick={() => onChange(!value)}
        >
          {label ? (
            label
          ) : (
            <span className="text-text-5 text-[14px] font-normal leading-[22px]">
              {value ? labelOn : labelOff}
            </span>
          )}
        </button>
      </div>
    </ConfigProvider>
  );
};

export default Switch;
