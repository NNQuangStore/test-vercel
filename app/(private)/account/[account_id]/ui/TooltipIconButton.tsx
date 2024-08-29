import Icon, { ITypeIcon } from "@/assets/icons";
import { colorsSet } from "@/tailwind.config";
import { Tooltip } from "antd";
import React from "react";

type PropsType = {
  tooltipText: string;
  type: ITypeIcon;
  onClick?: () => void;
};

const TooltipIconButton: React.FC<PropsType> = ({
  tooltipText,
  type,
  onClick,
}) => {
  return (
    <Tooltip
      placement="bottomLeft"
      title={
        <div className="text-text-6 text-base font-medium">{tooltipText}</div>
      }
      color={colorsSet["neutral-4"]}
      overlayInnerStyle={{
        display: "flex",
        height: "40px",
        padding: "4px 12px",
        alignItems: "center",
        gap: "10px",
        borderRadius: "5px",
      }}
    >
      <div
        className="w-10 h-10 flex items-center justify-center bg-primary-bg-1 rounded-sm cursor-pointer select-none"
        onClick={onClick}
      >
        <Icon type={type} />
      </div>
    </Tooltip>
  );
};

export default TooltipIconButton;
