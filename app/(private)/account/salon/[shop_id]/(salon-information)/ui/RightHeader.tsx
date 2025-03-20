'use client';
import TimePeriodSelector from '@/components/TimePeriodSelector';
import dayjs, { Dayjs } from 'dayjs';

interface IRightHeaderProps {
  setParams: (params: any) => void;
}

const RightHeader = ({ setParams }: IRightHeaderProps) => {
  const handleTimeChangeDate = (startDate: Dayjs, endDate: Dayjs) => {
    setParams({
      startDate: dayjs(startDate).format('MM-DD-YYYY'),
      endDate: dayjs(endDate).format('MM-DD-YYYY'),
    });
  };

  return (
    <div>
      <TimePeriodSelector onChangeDate={handleTimeChangeDate} />
    </div>
  );
};

export default RightHeader;
