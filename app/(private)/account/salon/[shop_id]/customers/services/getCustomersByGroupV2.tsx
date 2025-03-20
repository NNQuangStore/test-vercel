import { IArgumentType, request } from '@/request';
import useSWRMutation from 'swr/mutation';

const key = '/api/v1/campaign/customer-by-group';
export interface ICustomerByGroupV2ResItem {
  customerId: number;
  customerName: string;
  email: string;
  customerPhone: string;
  amountSpend: number;
  point: number;
  numVisit: number;
  lastTimeVisit: string;
  dob: string;
  totalAppointment: number;
  totalWalkIn: number;
}
export interface ICustomersByGroupV2Params {
  groupType: string;
  totalSend: number;
  avgGroup?: string[];
  birthdayGroup?: string[];
  rewardGroup?: string[];
  starType?: string[];
  visitType?: string[];
  totalDays?: number;
}

export const useGetCustomersByGroupV2 = (shopId?: string) => {
  const swrData = useSWRMutation(key + (shopId || ''), async (_key, { arg }: IArgumentType<ICustomersByGroupV2Params>) => {
    try {
      const res = await request('POST', key, arg, shopId);
      if (res.ok) {
        const response: ICustomerByGroupV2ResItem[] = await res.json();
        if (response) {
          return response;
        }
        return [];
      }
      return [];
    } catch (error) {
      return [];
    }
  });

  return {
    call: swrData.trigger,
    pending: swrData.isMutating,
    error: swrData.error,
  };
};
