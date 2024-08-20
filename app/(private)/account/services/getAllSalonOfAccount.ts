import { paramsPasser } from "@/request";
import useSWR, { SWRResponse } from "swr";

export interface ISalonFilterItem {
  id: number;
  accountId: number;
  uuid: string;
  address: string;
  city: string;
  createDate: number;
  email: string;
  phone: string;
  companyName: string;
  state: string;
  status: number;
  zip: string;
  countryId: number;
  timeZone: string;
  createByAccountId: number;
  apiKey: string;
  urlImageReviews: string;
  linkShareFormCovid19: string;
  aboutUs: string;
  tipAdjustV2: boolean;
}


const key = '/api/v1/shop/getAllShopByFilter';
export type IApiGetAllAccountParams = {
  keyword: string | null;
  page: number;
  pageSize: number;
};
export const useGetAllSalonOfAccount = (): SWRResponse<ISalonFilterItem[], any, any> => {
  const swrData = useSWR(key, async (url) => {
    try {
      const res = await fetch(url, { method: 'GET' });
      if (res.ok) {
        return res.json();
      }
      return null;
    } catch (error) {
      return null;
    }
  }, { revalidateOnFocus: false });
  return swrData;
};
