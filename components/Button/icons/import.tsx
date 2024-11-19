import React from "react";
import { ButtonIconProps } from "./type";

const Import = ({ fill: _fill, primary, success }: ButtonIconProps) => {
  let fill = _fill;
  if (primary) {
    fill = '#fff';
  } else if (success) {
    fill = '#007185';
  }
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_6708_17339)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M13.4727 6.00006L8.00094 0.52832L2.52903 6.00023L3.7068 7.17299L7.1676 3.71629V12.3331H8.83427V3.71614L12.2963 7.17312L13.4727 6.00006ZM3.33372 11.6664H1.78347L1.7832 14.333C1.7832 14.4671 1.80685 14.6024 1.87878 14.7156C1.93017 14.7964 1.99025 14.8716 2.05809 14.9399C2.18148 15.0641 2.32814 15.1627 2.48967 15.2302C2.6512 15.2976 2.82445 15.3326 2.9995 15.333L3.00038 15.333H13.0004C13.354 15.333 13.6931 15.1926 13.9432 14.9425C14.1932 14.6925 14.3337 14.3533 14.3337 13.9997V11.6664H12.667V13.6664H3.33372V11.6664Z"
          fill={fill || "white"}
        />
      </g>
      <defs>
        <clipPath id="clip0_6708_17339">
          <rect width="16" height="16" fill={fill || "white"} />
        </clipPath>
      </defs>
    </svg>
  );
};

export default Import;
