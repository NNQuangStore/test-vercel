import React from "react";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { colorsSet } from "@/tailwind.config";
interface SettingHeaderProps {
  name: string;
  detail: string;
}

const SettingHeader: React.FC<SettingHeaderProps> = ({ name, detail }) => {
  return (
    <div className="flex flex-nowrap items-start justify-start pt-4">
      <Button
        type="text"
        ghost
        icon={<ArrowLeftOutlined  style={{color: colorsSet["text-5"]}} />}
        className="bg-transparent"
        onClick={() => {}}
      />
      <div className="flex-1 mr-2 pb-4">
        <p className="text-lg text-text-5 font-semibold ">{name}</p>
        <p className="text-sm text-text-4 mt-1">{detail}</p>
      </div>
    </div>
  );
};

export default SettingHeader;
