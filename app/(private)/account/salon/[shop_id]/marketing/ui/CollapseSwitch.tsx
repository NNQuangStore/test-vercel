import React, { useEffect, useRef, useState } from "react";
import Icon from "@/assets/icons";
import Switch from "@/components/Switch";

type Props = {
  title: string;
  children?: React.ReactNode;
};

const CollapseSwitch: React.FC<Props> = ({ title, children }) => {
  const [active, setActive] = useState(false);
  const [height, setHeight] = useState("16px");
  const [isMeasured, setIsMeasured] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const handleSwitchChange = (checked: boolean) => {
    setActive(checked);
  };
  useEffect(() => {
    if (contentRef.current) {
      if (active) {
        setHeight(`${contentRef.current.scrollHeight}px`);
        setIsMeasured(true);
      } else {
        setHeight("16px");
      }
    }
  }, [active]);

  useEffect(() => {
    if (isMeasured && !active) {
      const timeout = setTimeout(() => {
        setHeight("16px");
        setIsMeasured(false);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [isMeasured, active]);

  return (
    <div className="shadow-custom rounded-[5px] border-[1px] border-solid border-border-3 bg-white">
      <div className="h-14 flex justify-between items-center px-6 rounded-t-[3px] bg-primary-bg-3">
        <div className="text-text-5 text-[18px] font-semibold">{title}</div>
        <div className="flex gap-6 items-center">
          <div className="flex items-center gap-2">
            <div className="text-text-5 text-[16px]">Active</div>
            <Switch value={active} onChange={handleSwitchChange} />
          </div>
          <div
            className={`transform transition-transform duration-300 ${
              active ? "rotate-180" : "rotate-0"
            }`}
          >
            <Icon type="arrowDown" />
          </div>
        </div>
      </div>
      <div
        className={`overflow-hidden transition-all duration-300`}
        style={{ height }}
      >
        <div ref={contentRef}>
          {active && <div className="px-6 py-4">{children}</div>}
        </div>
      </div>
    </div>
  );
};

export default CollapseSwitch;
