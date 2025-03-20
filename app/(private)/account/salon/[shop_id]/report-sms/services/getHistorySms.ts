import { paramsPasser, request } from '@/request';
import useSWR, { SWRResponse } from 'swr';

export interface IApiGetHistorySmsResData {
  data: IHistorySmsItem[];
  total: number;
  totalPage: number;
}
export interface IHistorySmsItem {
  customerName: string;
  phone: string;
  content: string;
  messageType: EMessageType;
  smsCount: number;
  status: string;
  sendTime: string;
}

export interface IApiGetHistorySmsParams {
  page?: number;
  pageSize?: number;
  keyword?: string;
  messageType?: EMessageType | '';
  status?: string;
}

export enum EMessageType {
  SMS_MARKETING = 2,
  SMS_BOOKING = 9,
  SMS_AUTO_BIRTHDAY = 13,
  SMS_REVIEWS = 8,
}

const key = '/api/v1/admin/store/history-sms';
export const useGetHistorySms = (shopId: string, params: IApiGetHistorySmsParams): SWRResponse<IApiGetHistorySmsResData, any, any> => {
  const queryKey = shopId ? `${key}/${shopId}?${paramsPasser(params)}` : null;

  return useSWR(queryKey, async () => {
    try {
      const res = await request('GET', `${key}?${paramsPasser(params)}`, null, shopId);
      if (res.ok) {
        const response = await res.json();
        return response;
      }
      return null;
    } catch (error) {
      return null;
    }
  });
};
