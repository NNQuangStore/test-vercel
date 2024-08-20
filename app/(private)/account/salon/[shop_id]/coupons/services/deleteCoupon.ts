import { IArgumentType, paramsPasser, request } from "@/request";
import useSWRMutation from "swr/mutation";
import { mutate } from "swr";
import { IApiGetListCouponsParams } from "./getListCouponByShop";

const key = '/api/v1/manage-coupon/delete'
export const useDeleteCoupon = (params?: IApiGetListCouponsParams) => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<number | string>) => {
    try {
      const res = await request('DELETE', _key + '/' + arg);
      if (res.ok) {
        if (params)
          mutate('/api/v1/manage-coupon/list' + '?' + paramsPasser(params));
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
