import { IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";

export interface IApiCloneCouponBodyData {
  couponId: number;
  shopId: number[];
}

const key = '/api/v1/manage-coupon/clone-coupon';

export const useCloneCoupon = () => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<IApiCloneCouponBodyData>) => {
    try {
      const res = await request('POST', _key, arg);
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
