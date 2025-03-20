import { request } from '@/request';
import useSWR, { SWRResponse } from 'swr';

export interface IApiGetSummaryCoupon {
  totalCoupon: number;
  couponUsed: number;
  amountUsed: number;
  totalBill: number;
  profit: number;
}

const key = '/api/v1/admin/store/summary-coupon';
export const useGetSummaryCoupon = (shopId: string): SWRResponse<IApiGetSummaryCoupon, any, any> => {
  return useSWR(shopId ? key + shopId : null, async () => {
    try {
      const res = await request('GET', key, null, shopId);
      if (res.ok) {
        const response = await res.json();
        if (response) {
          return response;
        }
      }
      return null;
    } catch (error) {
      return null;
    }
  });
};
