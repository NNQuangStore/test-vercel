import React, { useState } from 'react';

interface TimeRangeSelectorProps {
  onSelect: (range: string) => void;
}

const TimeRangeSelector: React.FC<TimeRangeSelectorProps> = ({ onSelect }) => {
  const [selectedRange, setSelectedRange] = useState<string>('12 months');

  const handleSelect = (range: string) => {
    setSelectedRange(range);
    onSelect(range);
  };

  return (
    <div className="flex space-x-2 p-2 rounded-lg bg-neutral-3">
      <button
        className={`text-text-4 text-sm px-4 py-2 rounded ${
          selectedRange === '30 days' ? 'bg-teal-500 shadow' : 'hover:bg-gray-200'
        }`}
        onClick={() => handleSelect('30 days')}
      >
        30 days
      </button>
      <button
        className={`text-text-4 text-sm px-4 py-2 rounded ${
          selectedRange === '7 days' ? 'bg-teal-500 text-white shadow' : 'hover:bg-gray-200'
        }`}
        onClick={() => handleSelect('7 days')}
      >
        7 days
      </button>
      <button
        className={`text-text-4 text-sm px-4 py-2 rounded ${
          selectedRange === '12 months' ? 'bg-teal-500 text-white shadow' : 'hover:bg-gray-200'
        }`}
        onClick={() => handleSelect('12 months')}
      >
        12 months
      </button>
      <button
        className={`text-text-4 text-sm px-4 py-2 rounded ${
          selectedRange === 'Custom' ? 'bg-teal-500 text-white shadow' : 'hover:bg-gray-200'
        }`}
        onClick={() => handleSelect('Custom')}
      >
        Custom
      </button>
    </div>
  );
};

export default TimeRangeSelector;