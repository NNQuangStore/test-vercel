import { IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";

export interface IApiUpdateStatusCampaign {
  campaignId: number;
  status: string;
}

const key = '/api/v1/campaign/update-status';
export const useUpdateStatusCampaign = (shopId: string) => {
  const swrData = useSWRMutation(shopId ? key + shopId : null, async (_key, { arg }: IArgumentType<IApiUpdateStatusCampaign>) => {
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
