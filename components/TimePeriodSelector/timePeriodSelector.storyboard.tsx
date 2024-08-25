"use client";
import TimePeriodSelector from ".";

const TimePeriodSelectorStoryboard = () => {
  return (
    <div className="border-4 border-dotted">
      <div className="text-[24px] font-semibold">
        TimePeriodSelectorStoryboard
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap gap-1">
          <TimePeriodSelector />
        </div>
      </div>
    </div>
  );
};

export default TimePeriodSelectorStoryboard;
