import { request } from "@/request";
import useSWR, { SWRResponse } from "swr";

export interface IReportCouponDetailResData {
  totalTickets: number;
  totalAmount: number;
  totalDiscount: number;
  totalProfit: number;
  tracking: IReportCouponDetailTrackingItem[];
}

export interface IReportCouponDetailTrackingItem {
  customerName: string;
  customerPhone: string;
  usedDate: string;
  ticketNumber: string;
  amount: number;
  discount: number;
  status: string;
}


const key = '/api/v1/manage-coupon/report';

export const useGetReportCouponDetail = (couponId: string): SWRResponse<IReportCouponDetailResData | null, any, any> => {
  const swrData = useSWR(couponId ? key + '/' + couponId : null, async (url) => {
    try {
      const res = await request('GET', url, null);
      if (res.ok) {
        const response: IReportCouponDetailResData = await res.json();
        return response;
      }
      return null;
    } catch (error) {
      return null;
    }
  }, { revalidateOnFocus: false });
  return swrData;
};
