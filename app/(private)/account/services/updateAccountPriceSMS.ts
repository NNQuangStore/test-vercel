import { IArgumentType, request } from "@/request";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";

export interface IApiUpdateAccountPriceSMS {
  accountId: number;
  priceSms: number;
}

const key = '/api/v1/admin/updatePriceSms';
export const useUpdateAccountPriceSMS = () => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<IApiUpdateAccountPriceSMS>) => {
    try {
      const res = await request('PUT', _key, {
        type: 'ICHECKINS/ACCOUNT_SUMMARY/UPDATE_PRICE_ACCOUNT_SUMMARY',
        payload: arg,
      });
      if (res.ok) {
        mutate('/api/v1/admin/getPriceSmsByAccount/' + arg.accountId, undefined, { revalidate: false });
        return await res.json();
      }
      return null;
    } catch (error) {
      return error;
    }
  });

  return {
    call: swrData.trigger,
    pending: swrData.isMutating,
    error: swrData.error,
  };
};
