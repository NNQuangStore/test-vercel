import Button from "@/components/Button";
import Switch from "@/components/Switch";
import { Form } from "antd";
import React, { useState } from "react";

type PropsType = {
  name: string;
  switchLabel: string;
  onClickCopyLink?: () => void;
};

const SwitchCopyLink: React.FC<PropsType> = ({
  name,
  switchLabel,
  onClickCopyLink,
}) => {
  const [isShowCopyLink, setIsShowCopyLink] = useState(false);
  const handleChangeSwitch = (open: boolean) => {
    setIsShowCopyLink(open);
  };

  return (
    <div className="flex gap-4 items-center min-h-12">
      <Form.Item name={name} noStyle>
        <Switch label={switchLabel} onChange={handleChangeSwitch} />
      </Form.Item>
      {isShowCopyLink && (
        <Button icon="copySecondary" ghost onClick={onClickCopyLink}>
          Copy link
        </Button>
      )}
    </div>
  );
};

export default SwitchCopyLink;
