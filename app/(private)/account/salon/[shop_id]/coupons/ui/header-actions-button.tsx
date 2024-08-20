import React from "react";
import Button from "@/components/Button";

interface HeaderActionButtonsProps {
  onCopy?: () => void;
  onDelete?: () => void;
  onCreate?: () => void;
  hasSelected?: boolean;
}

export const HeaderActionButtons: React.FC<HeaderActionButtonsProps> = ({ onCreate }) => {
  const classActive = "!bg-primary-5 !border-none !text-white !rounded-sm";
  return (
    <div className="flex space-x-2 mx-5">
      <Button
        icon={'plus'}
        onClick={onCreate}
        className={classActive}
      >
        Create Coupon
      </Button>
    </div>
  );
};
