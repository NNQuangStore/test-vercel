'use client';

interface ISalonSummaryItemProps {
  label: string;
  value: number | string;
  icon: React.ReactNode;
}

const SalonSummaryItem = ({ label, value, icon }: ISalonSummaryItemProps) => {
  return (
    <div className='flex items-center justify-between p-4 rounded-[4px] bg-neutral-1 shadow-custom h-full border border-border-2'>
      <div className='flex flex-col gap-2'>
        <span className='text-lg text-text-4 font-medium font-'>{label}</span>
        <span className='text-[32px] text-text-5 font-semibold'>{value}</span>
      </div>
      {icon}
    </div>
  );
};

export default SalonSummaryItem;
