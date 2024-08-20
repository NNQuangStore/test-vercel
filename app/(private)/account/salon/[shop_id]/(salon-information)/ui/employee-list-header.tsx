import Button from "@/components/Button";
import Input from "@/components/Input";
import Select from "@/components/Select";
import React, { useState } from "react";

interface EmployeeListHeaderProps {
  total?: number;
}

const optionSelect = [
  { value: "ALL", label: "All Position" },
  { value: "ADMIN", label: "Admin" },
];

const EmployeeListHeader: React.FC<EmployeeListHeaderProps> = ({ total = 0 }) => {
  const [selected, setSelected] = useState<string | undefined>("ALL");
  const onSelect = (value?: string) => {
    setSelected(value);
  };

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Employee List ({total})</h2>
      <div className="flex gap-3">
        <div className="flex-1">
          <Input suffixIcon="searchIcon" placeholder="Employee Name" />
        </div>
        <div className="flex-1">
          <Input
            suffixIcon="searchIcon"
            placeholder="Last 4 digits phone number"
          />
        </div>
        <div className="flex-1">
          <Select options={optionSelect} onChange={onSelect} value={selected} />
        </div>
        <Button secondary>
          <div className="px-6">Search</div>
        </Button>
      </div>
    </>
  );
};

export default EmployeeListHeader