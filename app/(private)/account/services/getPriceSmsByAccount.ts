import { FormInstance } from "antd";
import useSWR, { SWRResponse } from "swr";

export interface IAccountPriceSmsResData {
  id: number;
  accountId: number;
  pricing: number;
  period: number;
  createDate: number;
  updateDate: number;
}

const key = '/api/v1/admin/getPriceSmsByAccount';

export const useGetPriceSmsByAccount = (accountId: number | null, form: FormInstance<any>): SWRResponse<IAccountPriceSmsResData | null, any, any> => {
  const swrData = useSWR(accountId ? (key + '/' + accountId) : null, async (url) => {
    try {
      const res = await fetch(url, { method: 'GET' });
      if (res.ok) {
        const response: IAccountPriceSmsResData = await res.json();
        form.setFieldValue('priceSms', response.pricing);
        return response;
      }
      return null;
    } catch (error) {
      return null;
    }
  }, { revalidateOnFocus: false });
  return swrData;
};
