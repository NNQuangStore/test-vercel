import { useMemo, useState } from "react";
import { Rule } from "antd/es/form";
import { Form } from "antd";
import AreaSuggestInputCustom from "./AreaSuggestInputCustom";
import { ITypeIconInput } from "../icons";

const { Item } = Form;
type Props = {
  name?: any;
  rules?: Rule[];
  required?: boolean;
  requiredMessage?: string;

  label?: string;
  prefixIcon?: ITypeIconInput;
  suffixIcon?: ITypeIconInput;
  disabled?: boolean;
  placeholder?: string;
  suggestOptions?: (string | number)[];
  suggestions?: { label: string, value: string }[];
  value?: string;
  onChange?: (value?: string) => void;
};

const AreaInputSuggest: React.FC<Props> = ({
  name,
  rules,
  required,
  requiredMessage,

  label,
  prefixIcon,
  suffixIcon,
  disabled,
  placeholder,
  suggestOptions,
  suggestions,
  value: controlledValue,
  onChange: controlledOnChange,
}) => {
  const [internalValue, setInternalValue] = useState<string | undefined>(
    controlledValue
  );

  const _rule = useMemo(() => {
    if (!required) return rules;
    const baseRules = Array.isArray(rules) ? rules : [];
    return baseRules.concat([
      { required: true, message: requiredMessage || "It is required" },
    ]);
  }, [rules, required, requiredMessage]);

  const handleChange = (value?: string) => {
    if (controlledOnChange) {
      controlledOnChange(value); // controlled mode
    } else {
      setInternalValue(value); // uncontrolled mode
    }
  };

  if (name)
    return (
      <Item name={name} rules={_rule} noStyle>
        <Item shouldUpdate>
          {({ getFieldValue, setFieldsValue, getFieldError }) => {
            const _error = getFieldError(name);
            const value = getFieldValue(name);

            const handleChange = (newValue?: string) => {
              setFieldsValue({ [name]: newValue || "" });
            };
            return (
              <AreaSuggestInputCustom
                value={value}
                onChange={handleChange}
                label={label}
                required={required}
                prefixIcon={prefixIcon}
                suffixIcon={suffixIcon}
                disabled={disabled}
                placeholder={placeholder}
                suggestOptions={suggestOptions}
                suggestions={suggestions}
                error={_error}
              />
            );
          }}
        </Item>
      </Item>
    );

  return (
    <AreaSuggestInputCustom
      value={controlledValue !== undefined ? controlledValue : internalValue}
      onChange={handleChange}
      label={label}
      required={required}
      prefixIcon={prefixIcon}
      suffixIcon={suffixIcon}
      disabled={disabled}
      placeholder={placeholder}
      suggestOptions={suggestOptions}
      suggestions={suggestions}
    />
  );
};
export default AreaInputSuggest;
