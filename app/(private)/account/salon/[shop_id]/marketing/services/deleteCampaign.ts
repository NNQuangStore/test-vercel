import { IArgumentType, paramsPasser, request } from "@/request";
import useSWRMutation from "swr/mutation";
import { mutate } from "swr";

const key = '/api/v1/campaign/delete'
export const useDeleteCampaign = (shopId: string) => {
  const swrData = useSWRMutation(shopId ? key + shopId : '', async (_key, { arg }: IArgumentType<number>) => {
    try {
      const res = await request('DELETE', key + '/' + arg, null, shopId);
      if (res.ok) {
        return await res.json();
      }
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
