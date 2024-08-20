import Button from "@/components/Button";
import React from "react";

interface SubBarSalonInfoProps {
  name: string;
  phone: string;
  email: string;
  address: string;
  onDelete: () => void;
  onSetting: () => void;
  onEdit: () => void;
}

const SubBarSalonInfo: React.FC<SubBarSalonInfoProps> = ({
  name,
  phone,
  email,
  address,
  onDelete,
  onSetting,
  onEdit,
}) => {

  return (
    <div className="text-text-1 text-sm p-4 border-b-[1px] border-b-primary-4 border-t-[1px] border-t-primary-4">
      <h2 className="text-md font-bold text-primary-4">{name}</h2>
      <p>{phone}</p>
      <p>{email}</p>
      <p>{address}</p>

      <div className="flex justify-between mt-4 gap-4">
        <Button
          onClick={onDelete}
          outline
          icon="deleteSM"
          className="flex-1"
          classNameText="text-primary-5"
        >
          Delete
        </Button>
        <Button
          onClick={onSetting}
          outline
          icon="setting"
          className="flex-1"
          classNameText="text-primary-5"
        >
          Setting
        </Button>
        <Button
          onClick={onEdit}
          icon="editWhite"
          secondary
          className="flex-1"
        >
          Edit
        </Button>
      </div>
    </div>
  );
};

export default SubBarSalonInfo;
