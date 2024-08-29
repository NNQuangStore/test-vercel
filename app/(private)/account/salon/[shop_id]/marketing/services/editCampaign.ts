import { IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";

export interface IApiUpdateCampaign {
  campaignId: number;
  couponId: number | null;
  customers: IApiCreateCampaignCustomerItem[];
  message: string;
  sendAllCustomer: boolean;
  title: string;
  type: 'EMAIL' | 'SMS';
  sendTime: string;
}

export interface IApiCreateCampaignCustomerItem {
  email: string;
  name: string;
  phone: string;
}

const key = '/api/v1/campaign/update';
export const useUpdateCampaign = (shopId: string) => {
  const swrData = useSWRMutation(shopId ? key + shopId : null, async (_key, { arg }: IArgumentType<IApiUpdateCampaign>) => {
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
