"use client";
import { Select as AntSelect, ConfigProvider, SelectProps, Tag, Tooltip } from "antd";
import IconForSelect from "../icons";
import { getSelectStyle } from "../styles";
import { colorsSet } from "@/tailwind.config";
import { ReactNode, useState } from "react";
import { CloseOutlined } from "@ant-design/icons";
const selectTheme = {
  token: {
    controlHeight: 48,
    borderRadius: 0,
  },
  components: {
    Select: {
      paddingSM: 11,
      optionSelectedFontWeight: 400,
      optionSelectedColor: colorsSet["text-5"],
      optionFontSize: 14,
      optionSelectedBg: colorsSet["primary-bg-2"],
    },
  },
};

interface Option {
  value: string | number;
  label: string;
}

interface SelectMultipleCustomProps {
  options: Option[];
  disabled?: boolean;
  error?: string;
  value?: string[];
  onChange?: (value: string[]) => void;
  placeholder?: string;
}
type LabelRender = SelectProps["labelRender"];
type TagRender = SelectProps["tagRender"];

const SelectMultipleCustom: React.FC<SelectMultipleCustomProps> = ({
  options,
  disabled = false,
  error,
  value,
  onChange,
  placeholder,
}) => {
  const [open, setOpen] = useState(false);

  const onDropdownVisibleChange = (open?: boolean) => {
    setOpen(!!open);
  };

  const labelSelect: LabelRender = (props) => {
    const { label } = props;
    return <div className="text-base text-neutral-7">{label}</div>;
  };

  const customTag:TagRender = (props) => {
    const { label, closable, onClose } = props;
  
    return (
      <div className="flex items-center bg-neutral-4 text-text-5 rounded px-2 py-1 mr-1 mb-1">
        <span className="mr-2">{label}</span>
        {closable && (
          <span
            className="cursor-pointer text-text-5 hover:text-red-500"
            onClick={onClose}
          >
            &times;
          </span>
        )}
      </div>
    );
  };
  
  return (
    <ConfigProvider theme={selectTheme}>
      <AntSelect
        mode="multiple"
        maxTagCount="responsive"
        dropdownStyle={{ padding: "4px 0", borderRadius: 4 }}
        onDropdownVisibleChange={onDropdownVisibleChange}
        suffixIcon={<IconForSelect type={open ? "arrowUp" : "arrowDown"} />}
        variant="borderless"
        className={getSelectStyle({ disabled, error: !!error, multiple: true })}
        disabled={disabled}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        labelRender={labelSelect}
        tagRender={customTag}
      >
        {options?.map((option) => (
          <AntSelect.Option key={option.value} value={option.value}>
            {option.label}
          </AntSelect.Option>
        ))}
      </AntSelect>
    </ConfigProvider>
  );
};

export default SelectMultipleCustom;
