import { paramsPasser, request } from "@/request";
import useSWR, { SWRResponse } from "swr";

const key = '/api/v1/customer/getListByShopId';

export type IApiGetListCustomerParams = {
  page: number;
  pageSize: number;
  endTime?: string;
  keyWord?: string;
  startTime?: string;
};

export interface ICustomerItem {
  id: number;
  birthday: number;
  createDate: number;
  name: string;
  email: string;
  customerType: string;
  note: string;
  phone: string;
  registerDate: number;
  shopId: number;
  status: number;
  isVisit: boolean;
  point: number;
  confirmCode: string;
  balance: number;
  qrCode: string;
  numVisit?: number;
  lastDateVisit?: number;
}

export const useGetListCustomer = (shopId: string, params: IApiGetListCustomerParams): SWRResponse<{ total: number, data: ICustomerItem[] }, any, any> => {
  return useSWR(key + shopId + paramsPasser(params), async () => {
    try {
      const res = await request('GET', key + '?' + paramsPasser(params), null, shopId);
      if (res.ok) {
        const response = await res.json();
        if (response) {
          return response;
        }
        return { total: 0, data: [] };
      }
      return { total: 0, data: [] };
    } catch (error) {
      return { total: 0, data: [] };
    }
  });
};
