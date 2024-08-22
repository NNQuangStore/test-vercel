import { IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";
import { IAllAutoMarketingItem } from "./getAllAutoMarketing";

const key = '/api/v1/marketing/update-auto-marketing';
export const useUpdateAutoMarketing = (shopId: string) => {
  const swrData = useSWRMutation(shopId ? key + shopId : null, async (_key, { arg }: IArgumentType<IAllAutoMarketingItem[]>) => {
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
