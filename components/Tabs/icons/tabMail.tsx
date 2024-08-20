import React from "react";
import { TabsIconProps } from "./type";

const TabMail = ({ active }: TabsIconProps) => {
  return (
    <svg
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2.91699 3C2.22664 3 1.66699 3.55964 1.66699 4.25V16.75C1.66699 17.4404 2.22664 18 2.91699 18H17.0837C17.774 18 18.3337 17.4404 18.3337 16.75V4.25C18.3337 3.55964 17.774 3 17.0837 3H2.91699ZM3.33366 16.3333V4.66667H16.667V16.3333H3.33366ZM5.058 6.89816L10.0003 10.3198L14.9426 6.89816L15.8913 8.26848L10.7118 11.8543C10.2838 12.1506 9.71687 12.1506 9.28881 11.8543L4.10931 8.26848L5.058 6.89816Z"
        fill={active ? "#007185" : "#1D2129"}
      />
    </svg>
  );
};

export default TabMail;
