'use client';

import Button from '@/components/Button';
import { useRouter } from 'next/navigation';

const RightSmsHeader = ({ shopId }: { shopId: string }) => {
  const router = useRouter();
  const onCreate = () => {
    router.push(`/account/salon/${shopId}/marketing/create/sms-campaign`);
  };
  return (
    <Button primary icon='plus' onClick={onCreate}>
      Create SMS Campaign
    </Button>
  );
};

export default RightSmsHeader;
