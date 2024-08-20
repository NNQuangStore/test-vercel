import React, { useEffect, useRef, useState } from "react";
import Switch from "@/components/Switch";

type Props = {
  children?: React.ReactNode;
};

const HolidayCollapseSwitch: React.FC<Props> = ({ children }) => {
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

  const label = (
    <div className="text-text-5 text-[16px] pl-[6px]">
      Auto Marketing for the Holiday Season
    </div>
  );

  return (
    <div className="shadow-custom rounded-[5px] border-[1px] border-solid border-border-3 bg-white">
      <div className="h-14 flex justify-center items-center px-6 rounded-t-[3px] bg-primary-bg-3">
        <Switch value={active} onChange={handleSwitchChange} label={label} />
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

export default HolidayCollapseSwitch;
