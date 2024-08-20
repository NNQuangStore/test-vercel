import { IArgumentType, request } from "@/request";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";

export interface IApiUpdateAutoMarketingBodyItem {
  autoSmsType: string;
  contentSms: string;
  couponId: number;
  createDate: string;
  id: number;
  isSentCoupon: boolean;
  preSentSmsDay: number;
  shopId: number;
  status: number;
  updateDate: string;
}

const key = '/api/v1/marketing/update-auto-marketing';
export const useUpdateAutoMarketing = (shopId: string) => {
  const swrData = useSWRMutation(shopId ? key + shopId : null, async (_key, { arg }: IArgumentType<IApiUpdateAutoMarketingBodyItem[]>) => {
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
