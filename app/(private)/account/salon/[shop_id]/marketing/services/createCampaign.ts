import { IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";
import { ICustomersByGroupParams } from "../../customers/services/getCustomersByGroup";

export interface IApiCreateCampaign {
  couponId: number | null;
  customers: IApiCreateCampaignCustomerItem[];
  message: string;
  sendAllCustomer: boolean;
  sendTime: string;
  title: string;
  type: 'EMAIL' | 'SMS';
  filter?: ICustomersByGroupParams;
  sendNow: boolean;
}

export interface IApiCreateCampaignCustomerItem {
  email: string;
  name: string;
  phone: string;
}

const key = '/api/v1/campaign/create';
export const useCreateCampaign = (shopId: string) => {
  const swrData = useSWRMutation(shopId ? key + shopId : null, async (_key, { arg }: IArgumentType<IApiCreateCampaign>) => {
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
