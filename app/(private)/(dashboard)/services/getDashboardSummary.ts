import { setPageLoading } from "@/components/PageLoading";
import { paramsPasser } from "@/request";
import useSWR, { SWRResponse } from "swr";
export interface IDashboardTop10BestItem {
  businessName: string;
  email: string;
  transactions: number;
  incomes: number;
  creditCards: number;
  cash: number;
  giftCards: number;
  loyaltyRedeems: number;
  totalOther: number;
}
export interface IDashboardSummaryResData {
  totalAccount: number;
  totalTransaction: number;
  totalIncomes: number;
  totalCreditCards: number;
  totalCash: number;
  totalGiftCard: number;
  totalLoyaltyRedeem: number;
  totalOther: number;
  top10Best: IDashboardTop10BestItem[];
}

const key = '/api/v1/admin/dashboard/summary';
export type IApiGetDashboardSummary = {
  startTime: string;
  endTime: string;
};
export const useGetDashboardSummary = (params: IApiGetDashboardSummary): SWRResponse<IDashboardSummaryResData, any, any> => {
  const swrData = useSWR(key + '?' + paramsPasser(params), async (url) => {
    setPageLoading(true);
    try {
      const res = await fetch(url, { method: 'GET' });
      if (res.ok) {
        return res.json();
      }
      return null;
    } catch (error) {
      return null;
    } finally {
      setPageLoading(false);
    }
  }, { revalidateOnFocus: false });
  return swrData;
};
