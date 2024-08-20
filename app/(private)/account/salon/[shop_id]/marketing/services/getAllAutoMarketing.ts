import { request } from "@/request";
import useSWR, { SWRResponse } from "swr";

export interface IAllAutoMarketingConfigResData { };
const key = '/api/v1/marketing/auto-marketing';
export const useGetAllAutoMarketing = (shopId: string): SWRResponse<IAllAutoMarketingConfigResData, any, any> => {
  return useSWR(shopId ? (key + shopId) : null, async () => {
    try {
      const res = await request('GET', key, null, shopId);
      if (res.ok) {
        const response = await res.json();
        if (response) return response;
      }
      return null;
    } catch (error) {
      return null;
    }
  });
};
