import { paramsPasser, request } from '@/request';
import useSWR, { SWRResponse } from 'swr';

export interface IApiGetAccountInfoSummary {
  totalEmployees: number;
  totalCustomers: number;
  totalTransactions: number;
  totalSmsSend: number;
  totalIncomes: number;
  feeCreditCards: number;
  totalCreditCards: number;
  totalCash: number;
  totalGiftCard: number;
  totalLoyaltyRedeem: number;
  totalOther: number;
  couponProfit: number;
}

export interface IApiGetAccountInfoSummaryParams {
  startDate: string;
  endDate: string;
}

const key = '/api/v1/admin/store/summary-dashboard';
export const useGetAccountInfoSummary = (shopId: string, params: IApiGetAccountInfoSummaryParams): SWRResponse<IApiGetAccountInfoSummary, any, any> => {
  const queryKey = shopId ? `${key}/${shopId}?${paramsPasser(params)}` : null;

  return useSWR(queryKey, async () => {
    try {
      const res = await request('GET', `${key}?${paramsPasser(params)}`, null, shopId);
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
