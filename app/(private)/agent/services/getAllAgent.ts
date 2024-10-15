import { paramsPasser } from "@/request";
import useSWR, { SWRResponse } from "swr";

export interface IAgentListItemData {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  state: string;
  city: string;
  password: string;
  zipCode: string;
  registerDate: number;
  numberLoginFail: number;
  role: number;
  status: number;
  createDate: number;
  updateDate: number;
  createByAccountId: number;
  modifiedBy: number;
  userPresentId: number;
  balanceAmount: number;
  countryName: string;
  accessToken: string;
  isSendWarningSms1: number;
  isSendWarningSms2: number;
}

const key = '/api/v1/agent/getAll';
export type IApiGetAllAgentParams = {
  keyword: string | null;
  page: number;
  pageSize: number;
  startTime?: string | null;
  endTime?: string | null;
};
export const useGetAllAgent = (params: IApiGetAllAgentParams): SWRResponse<{ total: number, agents: IAgentListItemData[] }, any, any> => {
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
