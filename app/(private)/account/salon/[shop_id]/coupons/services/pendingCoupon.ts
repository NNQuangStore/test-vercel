import { IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";

const key = '/api/v1/manage-coupon/update-status';
export const usePendingCoupon = () => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<string>) => {
    const body = {
      couponId: arg,
      status: "PENDING"
    };

    try {
      const res = await request('PUT', _key, body);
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
