import React from "react";
import IconForTabs, { ITypeIconTabs } from "./icons";

type Props = {
  label: React.ReactNode;
  icon?: ITypeIconTabs;
  isActive?: boolean;
};

const TabsTabLabel: React.FC<Props> = ({ label, icon, isActive }) => {
  return (
    <div className="px-4 flex gap-1 h-[30px] items-center">
      {icon && <IconForTabs type={icon} active={isActive} />}
      {label}
    </div>
  );
};

export default TabsTabLabel;
