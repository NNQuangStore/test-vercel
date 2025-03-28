import { IArgumentType, request, paramsPasser } from '@/request';
import useSWRMutation from 'swr/mutation';

const key = '/api/v1/customer/getListByShopId';
export interface ICustomerManualItem {
  id: string;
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
  point: number;
  confirmCode: string;
  balance: number;
  qrCode: string;
  qrCodeImage: string;
  lastDateVisit: number;
  numVisit: number;
}

export interface ICustomersManualParams {
  keyword?: string;
}

export const useGetCustomersManual = (shopId?: string) => {
  const swrData = useSWRMutation(key + (shopId || ''), async (_key, { arg }: IArgumentType<ICustomersManualParams>) => {
    try {
      const res = await request('GET', `${key}?${paramsPasser(arg)}`, null, shopId);
      if (res.ok) {
        const response: { data: ICustomerManualItem[] } = await res.json();
        if (response) {
          return response?.data || [];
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
