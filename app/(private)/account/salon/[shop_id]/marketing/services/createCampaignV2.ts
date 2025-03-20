import { IArgumentType, request } from '@/request';
import useSWRMutation from 'swr/mutation';

export interface IApiCreateCampaignV2 {
  couponId: number;
  customers: IApiCreateCampaignCustomerItemV2[];
  message: string;
  sendNow: boolean;
  sendTime: string;
  title: string;
  type: string;
}

export interface IApiCreateCampaignCustomerItemV2 {
  key: string;
  name: string;
  phone: string;
  email: string;
  point: number;
}

const key = '/api/v1/campaign/createV2';
export const useCreateCampaignV2 = (shopId: string) => {
  const swrData = useSWRMutation(shopId ? key + shopId : null, async (_key, { arg }: IArgumentType<IApiCreateCampaignV2>) => {
    try {
      const res = await request('POST', key, arg, shopId);
      if (res.ok) {
        return await res.json();
      }
      return null;
    } catch (error) {
      return error;
    }
  });

  return {
    call: swrData.trigger,
    pending: swrData.isMutating,
    error: swrData.error,
  };
};
