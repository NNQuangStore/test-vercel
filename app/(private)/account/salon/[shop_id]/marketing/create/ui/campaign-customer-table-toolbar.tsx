import Button from "@/components/Button";
import Input from "@/components/Input";
import RadioGroup from "@/components/RadioGroup";
import Radio from "@/components/RadioGroup/Radio";
import Select from "@/components/Select";
import { RadioChangeEvent, Upload } from "antd";
import { useState } from "react";

const CampaignCustomerTableToolBar = () => {
  const [typeGroup, setTypeGroup] = useState<"ALL" | "UPLOAD" | "CUSTOM">(
    "ALL"
  );

  const onChangeTypeGroup = (e: RadioChangeEvent) => {
    setTypeGroup(e.target.value);
  };

  return (
    <div className="flex w-full flex-col pb-6">
      <div className="flex justify-between items-center">
        <span className="text-lg text-text-5">Group&rsquo;s Campaign</span>
        <Button outline secondary icon="download">
          Template Group&rsquo;s Campaign
        </Button>
      </div>
      <RadioGroup
        onChange={onChangeTypeGroup}
        value={typeGroup}
        className="!flex !py-6"
      >
        <div className="flex-1">
          <Radio value={"ALL"} label="All Group's Campaign" />
        </div>
        <div className="flex-1">
          <Radio value={"UPLOAD"} label="Upload File" />
        </div>
        <div className="flex-1">
          <Radio value={"CUSTOM"} label="Custom" />
        </div>
      </RadioGroup>
      {typeGroup === "ALL" && (
        <Select options={[{ value: "all", label: "All Group" }]} />
      )}
      {typeGroup === "UPLOAD" && (
        <Upload className="w-full [&>.ant-upload]:w-full" >
          <Button icon="export" fullWidth className="w-full">
            Upload file
          </Button>
        </Upload>
      )}
      {typeGroup === "CUSTOM" && (
        <Input suffixIcon="searchIcon" placeholder="Customer phone/name" />
      )}
    </div>
  );
};

export default CampaignCustomerTableToolBar;