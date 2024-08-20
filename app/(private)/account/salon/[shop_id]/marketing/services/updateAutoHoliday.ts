import { IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";

export interface IApiUpdateAutoHolidayBodyItem {
  active: boolean;
  content: string;
  couponId: number | null;
  id: number;
  sendTime: string;
}

const key = '/api/v1/marketing/update-holidays';
export const useUpdateAutoHoliday = (shopId: string) => {
  const swrData = useSWRMutation(shopId ? key + shopId : null, async (_key, { arg }: IArgumentType<IApiUpdateAutoHolidayBodyItem[]>) => {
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
