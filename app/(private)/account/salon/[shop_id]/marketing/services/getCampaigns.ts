import { paramsPasser, request } from "@/request";
import useSWR, { SWRResponse } from "swr";
export interface IApiGetCampaignsParams {
  page: number;
  size: number;
  type: 'SMS' | 'EMAIL',
  title?: string;
  status?: string | null;
};

export interface ICampaignItem {
  id: number;
  title: string;
  promotion: string;
  totalCustomer: number;
  totalSms: number;
  totalCost: number;
  createdDate: string;
  sendTime: string;
  status: string;
  sendAllCustomer: boolean;
}

const key = '/api/v1/campaign/list';

export const useGetCampaigns = (shopId: string, params: IApiGetCampaignsParams): SWRResponse<{ total: number; campaigns: ICampaignItem[]; totalPage: number; }, any, any> => {
  return useSWR(shopId ? (key + '?' + paramsPasser(params)) : null, async (url) => {
    try {
      const res = await request('GET', url, null, shopId);
      if (res.ok) {
        const response = await res.json();
        if (response) {
          return response;
        };
      }
      return [];
    } catch (error) {
      return [];
    }
  }, { revalidateOnFocus: false });
};
