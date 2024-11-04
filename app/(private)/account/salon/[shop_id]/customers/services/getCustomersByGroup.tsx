import { IArgumentType, paramsPasser, request } from "@/request";
import useSWRMutation from "swr/mutation";

const key = '/api/v1/customer/filterByGroup';
export interface ICustomerByGroupResItem {
  customerId: number;
  customerName: string;
  customerPhone: string;
  amountSpend: number;
  point: number;
  numVisit: number;
  lastTimeVisit: string;
  createdDate: string;
  dob: string;
  numNoReturn: number;
  numReturnDays: number;
}
export interface ICustomersByGroupParams {
  fromAmount?: number;
  fromDate?: string;
  fromPoint?: number;
  keySearch?: string;
  page?: number;
  size?: number;
  toAmount?: number;
  toDate?: string;
  toPoint?: number;
  type?: string;
}
export const CUSTOMER_GROUP_TYPE = {
  LOYALTY: 'LOYALTY',
  AT_RISK: 'NO_VISIT',
  RETURN: 'BEST_RETURN',
  BIRTHDAY: 'BIRTHDAY',
};

export const useGetCustomersByGroup = (shopId?: string) => {
  const swrData = useSWRMutation(key + (shopId || ''), async (_key, { arg }: IArgumentType<ICustomersByGroupParams>) => {
    try {
      const res = await request('POST', key, arg, shopId);
      if (res.ok) {
        const response = await res.json();
        if (response) {
          return response;
        }
        return { total: 0, customers: [] };
      }
      return { total: 0, customers: [] };
    } catch (error) {
      return { total: 0, customers: [] };
    }
  });

  return {
    call: swrData.trigger,
    pending: swrData.isMutating,
    error: swrData.error,
  };
};
