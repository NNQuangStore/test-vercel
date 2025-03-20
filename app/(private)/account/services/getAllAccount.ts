import { paramsPasser } from "@/request";
import useSWR, { SWRResponse } from "swr";

export interface IAccountListItemData {
  id: number;
  firstName: string;
  lastName: string;
  businessName: string;
  phone: string;
  email: string;
  address: string;
  state: string;
  city: string;
  password: string;
  zipCode: string;
  confirmCode: string;  
  createdDate  : number;
  numberLoginFail: number;
  role: number;
  status: number;
  createDate: number;
  createByAccountId: number;
  userPresentId: number;
  balanceAmount: number;
  countryName: string;
  accessToken: string;
  accountType: number;
  isSendWarningSms1: number;
  isSendWarningSms2: number;
}

const key = '/api/v1/admin/getAllAccount';
export type IApiGetAllAccountParams = {
  keyword: string | null;
  page: number;
  pageSize: number;
};
export const useGetAllAccount = (params: IApiGetAllAccountParams): SWRResponse<{ total: number, accounts: IAccountListItemData[] }, any, any> => {
  const swrData = useSWR(key + '?' + paramsPasser(params), async (url) => {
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
