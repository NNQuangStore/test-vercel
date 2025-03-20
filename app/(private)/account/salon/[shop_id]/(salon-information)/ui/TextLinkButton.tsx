'use client';

import Icon from '@/assets/icons';

const TextLinkButton = ({ text, onClick }: { text: string; onClick?: () => void }) => {
  return (
    <div className='flex items-center justify-between cursor-pointer ' onClick={onClick}>
      <div className='text-primary-4 text-base font-medium underline hover:text-primary-bg-3'>{text}</div>
      <Icon type='copy' />
    </div>
  );
};

export default TextLinkButton;
