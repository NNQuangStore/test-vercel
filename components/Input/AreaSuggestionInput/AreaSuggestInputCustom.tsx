import React, { useRef } from "react";
import IconForInput, { ITypeIconInput } from "../icons";
import { ErrorText, getInputStyle, labelStyle } from "../styles";
import TabSuggest from "./TabSuggest";

type Props = {
  label?: string;
  required?: boolean;
  prefixIcon?: ITypeIconInput;
  suffixIcon?: ITypeIconInput;
  disabled?: boolean;
  error?: string[];
  placeholder?: string;
  suggestOptions?: (string | number)[];
  suggestions?: { label: string, value: string }[];
  value?: string;
  onChange?: (value?: string) => void;
};

const AreaSuggestInputCustom: React.FC<Props> = ({
  label,
  required,
  prefixIcon,
  suffixIcon,
  disabled,
  error = undefined,
  placeholder,
  suggestions,
  value = "",
  onChange,
}) => {
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const handleChange = (text: string) => {
    onChange && onChange(text);
  };

  const onChooseSuggest = (suggest: string) => {
    // @ts-ignore
    const selectionStart = inputRef.current?.selectionStart || value?.length || 0;
    inputRef.current?.focus();
    const arr = value?.split('') || [];
    arr.splice(selectionStart, 0, suggest);
    handleChange(arr.join(''));
  };

  return (
    <div className="flex flex-col">
      {label && (
        <p className={labelStyle}>
          {label}
          {required ? (
            <span className="text-error-1 text-sm font-semibold">*</span>
          ) : null}
        </p>
      )}
      <div className="flex w-full relative">
        {prefixIcon && (
          <div className="absolute top-[8px] left-[10px] w-[20px] h-[20px]">
            <IconForInput type={prefixIcon} />
          </div>
        )}
        <textarea
          ref={inputRef}
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          className={getInputStyle({
            disabled,
            error: !!error?.length,
            prefixIcon: !!prefixIcon,
            suffixIcon: !!suffixIcon,
            multiple: true,
          })}
          placeholder={placeholder}
          disabled={disabled}
          rows={3}
        />
        {suffixIcon && (
          <div className="absolute top-[8px] right-[10px] w-[20px] h-[20px]">
            <IconForInput type={suffixIcon} />
          </div>
        )}
      </div>
      {suggestions && (
        <div className="flex gap-1 flex-wrap pt-2">
          {suggestions?.map((item, index) => (
            <TabSuggest
              key={`${item}_${index}`}
              onClick={() => onChooseSuggest(item.value)}
            >
              {item.label}
            </TabSuggest>
          ))}
        </div>
      )}
      {!!error?.length && (
        <div className="flex flex-col gap-1">
          {error.map((o) => (
            <ErrorText key={o} msg={o} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AreaSuggestInputCustom;
