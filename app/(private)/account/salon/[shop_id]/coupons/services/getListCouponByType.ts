import { request } from "@/request";
import useSWR, { SWRResponse } from "swr";
import { ICouponItem } from "./getListCouponByShop";

const key = '/api/v1/coupon/listByType';
export const useGetListCouponByType = (shopId: string, type: 'HOLIDAY_AUTO'): SWRResponse<ICouponItem[]> => {
  const swrData = useSWR(shopId ? (key + shopId) : null, async () => {
    const _key = key + '?type=' + type;
    try {
      const res = await request('GET', _key, null, shopId);
      if (res.ok) {
        return res.json();
      }
      return null;
    } catch (error) {
      return null;
    }
  }, { revalidateOnFocus: false });
  return swrData;
}
