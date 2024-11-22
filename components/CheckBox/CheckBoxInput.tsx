"use client";
import clsx from "clsx";
type Props = {
  value?: boolean;
  onChange?: (value: boolean) => void;
  indeterminate?: boolean;
  label?: string;
  labelGap?: number | string;
  className?: string;
};
const CheckBoxInput = ({
  indeterminate,
  onChange = () => undefined,
  value,
  label,
  labelGap,
  className,
}: Props) => {
  const icon = () => {
    if (indeterminate)
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="0.5"
            y="0.5"
            width="23"
            height="23"
            rx="2.5"
            fill="#007185"
            stroke="#007185"
          />
          <line
            x1="4.80078"
            y1="12.2"
            x2="19.2008"
            y2="12.2"
            stroke="white"
            strokeWidth="2"
          />
        </svg>
      );

    if (value)
      return (
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="24" height="24" rx="3" fill="#007185" />
          <path
            d="M10.1064 17C9.83962 17 9.58616 16.8884 9.3994 16.6931L5.62413 12.7447C5.23727 12.3401 5.23727 11.6704 5.62413 11.2658C6.01099 10.8612 6.6513 10.8612 7.03816 11.2658L10.1064 14.4747L16.9631 7.30345C17.35 6.89885 17.9903 6.89885 18.3772 7.30345C18.764 7.70806 18.764 8.37775 18.3772 8.78235L10.8134 16.6931C10.6267 16.8884 10.3732 17 10.1064 17Z"
            fill="white"
          />
        </svg>
      );
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="0.5"
          y="0.5"
          width="23"
          height="23"
          rx="2.5"
          fill="#F8F9FB"
          stroke="#858F9B"
        />
      </svg>
    );
  };
  return (
    <>
      <label
        className={clsx('ant-checkbox-custom select-none flex', labelGap ? `gap-${labelGap}` : "gap-1", 'items-center text-sm font-medium text-text-5 hover:cursor-pointer active:shadow-btn-secondary', className || '')}
      >
        <input
          type="checkbox"
          onChange={(e) => onChange(e.target.checked)}
          name=""
          value=""
          checked={value}
          style={{ display: "none" }}
        />
        {icon()}
        {label}
      </label>
    </>
  );
};

export default CheckBoxInput;
