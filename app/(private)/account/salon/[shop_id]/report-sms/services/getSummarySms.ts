import { request } from '@/request';
import useSWR, { SWRResponse } from 'swr';

export interface IApiGetSummarySms {
  totalSms: number;
  cost: number;
  totalSmsAppointment: number;
  totalSmsMarketing: number;
  totalSmsAutoBirthday: number;
  totalSmsReview: number;
  smsOthers: number;
}

const key = '/api/v1/admin/store/summary-sms?startDate=02-01-2025&endDate=02-28-2025';
export const useGetSummarySms = (shopId: string): SWRResponse<IApiGetSummarySms, any, any> => {
  return useSWR(shopId ? key + shopId : null, async () => {
    try {
      const res = await request('GET', key, null, shopId);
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
