"use client";
import { Select as AntSelect, ConfigProvider, SelectProps } from "antd";
import IconForSelect from "./icons";
import { getSelectStyle } from "./styles";
import { colorsSet } from "@/tailwind.config";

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

interface SelectCustomProps extends SelectProps {
  isError?: boolean;
}
type LabelRender = SelectProps["labelRender"];

const SelectCustom: React.FC<SelectCustomProps> = ({
  isError,
  disabled,
  ...props
}) => {
  const labelSelect: LabelRender = (props) => {
    const { label } = props;
    return <div className="text-base text-neutral-7 pr-2">{label}</div>;
  };

  return (
    <ConfigProvider theme={selectTheme}>
      <AntSelect
        {...props}
        dropdownStyle={{ padding: "4px 0", borderRadius: 4 }}
        suffixIcon={
          <IconForSelect type={props?.open ? "arrowUp" : "arrowDown"} />
        }
        variant="borderless"
        className={getSelectStyle({ disabled, error: isError, className: props.className })}
        disabled={disabled}
        labelRender={labelSelect}
      />
    </ConfigProvider>
  );
};

export default SelectCustom;
