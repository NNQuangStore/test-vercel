import React from "react";

type Props = {
  children?: React.ReactNode;
  onClick?: () => void;
};
const TabSuggest: React.FC<Props> = ({ children, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="flex flex-wrap whitespace-nowrap  justify-center items-center text-text-5 rounded-[100px] bg-neutral-5 px-[8px] py-[1px] cursor-pointer select-none"
    >
      {children}
    </div>
  );
};

export default TabSuggest;
