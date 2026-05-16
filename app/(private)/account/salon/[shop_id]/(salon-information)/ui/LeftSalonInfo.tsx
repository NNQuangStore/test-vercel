'use client';
import Icon from '@/assets/icons';
import { ISalonDetailResData } from '../../../services/getSalonDetail';
import TextLinkButton from './TextLinkButton';
import Button from '@/components/Button';

interface ILeftSalonInfoProps {
  data?: ISalonDetailResData | null;
  onDelete: () => void;
  onEdit: () => void;
  onCopyLink: (type: 'scheduler' | 'booking' | 'gift-card' | 'web-staff' | 'caller' | 'booking-v3') => void;
  onSettingCallerId?: () => void;
}

const LeftSalonInfo = ({ data, onDelete, onEdit, onCopyLink, onSettingCallerId = () => { } }: ILeftSalonInfoProps) => {
  return (
    <div className='p-6 flex flex-col gap-6 border-r border-border-3 bg-neutral-2 min-w-[450px]'>
      <div className='flex flex-col gap-4'>
        <div className='flex flex-col gap-2'>
          <div className='text-text-5 text-[28px] font-semibold'>{data?.companyName}</div>
          <div className='text-text-4 text-base font-medium flex gap-4 items-center'>
            <Icon type='phone' />
            <span>{data?.phone}</span>
          </div>
          <div className='text-text-4 text-base font-medium flex gap-4 items-center'>
            <Icon type='email' />
            <span>{data?.email}</span>
          </div>
          <div className='text-text-4 text-base font-medium flex gap-4 items-center'>
            <Icon type='group' />
            <span>{data?.address}</span>
          </div>
        </div>
        <div className='flex flex-col gap-1'>
          <TextLinkButton text='Schedule Book Link' onClick={() => onCopyLink('scheduler')} />
          <TextLinkButton text='Customer Book Link' onClick={() => onCopyLink('booking')} />
          <TextLinkButton text='Customer Book Link V3' onClick={() => onCopyLink('booking-v3')} />
          <TextLinkButton text='Gift Card Online Link' onClick={() => onCopyLink('gift-card')} />
          <TextLinkButton text='Admin Mobile Web Link' onClick={() => onCopyLink('web-staff')} />
          <TextLinkButton text='Caller x Scheduler Link' onClick={() => onCopyLink('caller')} />
        </div>
      </div>
      <div className='flex justify-between gap-2'>
        <Button onClick={onDelete} outline icon='deleteSM' className='flex-1' classNameText='text-primary-5'>
          Delete
        </Button>
        <Button onClick={onSettingCallerId} primary icon='settingCallerId' className='flex-1' classNameText='text-white whitespace-nowrap'>
          Setting Caller ID
        </Button>
        <Button onClick={onEdit} icon='editWhite' secondary className='flex-1'>
          Edit
        </Button>
      </div>
    </div>
  );
};

export default LeftSalonInfo;
