import Button from "@/components/Button";
import Input from "@/components/Input";
import { useState } from "react";

type Props = {
  onSubmit?: (value: string) => void;
};

const AddAnotherCustomer: React.FC<Props> = ({ onSubmit }) => {
  const [openForm, setOpenForm] = useState(false);
  const [value, setValue] = useState("");

  const onClick = () => {
    setOpenForm(true);
  };

  const handleSubmit = () => {
    onSubmit && onSubmit(value);
    setOpenForm(false);
    setValue("");
  };

  const onChangeValue = (value?: string) => {
    setValue(value || "");
  };

  return (
    <div>
      <div className={openForm ? "hidden" : "block"}>
        <Button onClick={onClick} icon="plus" secondary outline ghost>
          Add Another Customer Group
        </Button>
      </div>
      <div className={`${!openForm ? "hidden" : "block"}`}>
        <div className="flex gap-2 items-end">
          <div className="flex-grow">
            <Input
              value={value}
              onChange={onChangeValue}
              label="Customer Group's Name"
              placeholder="Please enter..."
            />
          </div>
          <Button secondary onClick={handleSubmit}>
            Create Group
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddAnotherCustomer;
