import { request } from "@/request";
import { FormInstance } from "antd";
import useSWR, { SWRResponse } from "swr";
export interface IAllAutoMarketingItem {
  id: number;
  shopId: number;
  autoSmsType: string;
  couponId?: string | number;
  contentSms: string;
  isSentCoupon: boolean;
  active?: boolean;
  status: number;
  preSentSmsDay: number;
  createDate: number;
  maximumSms: number;
}

const key = '/api/v1/marketing/auto-marketing';
export const useGetAllAutoMarketing = (shopId: string, form?: FormInstance<any>): SWRResponse<IAllAutoMarketingItem[], any, any> => {
  return useSWR(shopId ? (key + shopId) : null, async () => {
    try {
      const res = await request('GET', key, null, shopId);
      if (res.ok) {
        const response = await res.json();
        if (response) {
          form?.setFieldValue('data', response);
          return response;
        };
      }
      return null;
    } catch (error) {
      return null;
    }
  });
};
